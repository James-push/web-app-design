// web-app-design · motion
// Small, dependency-free helpers for touch-first motion. Load with <script src="motion.js"></script>; everything
// lives on window.Motion. Springs read the reduce-motion setting and jump straight to the end when it is on.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // A value that springs. response = seconds to get there (not a duration), damping 1 = no overshoot.
  // Always starts from where the value is now and keeps its speed, so it can be grabbed and redirected mid-move.
  class Value {
    constructor(v) { this.v = v; this.vel = 0; this.raf = 0; this.subs = []; }
    on(fn) { this.subs.push(fn); return this; }
    emit() { for (const f of this.subs) f(this.v); }
    set(v) { this.stop(); this.v = v; this.vel = 0; this.emit(); }
    stop() { cancelAnimationFrame(this.raf); this.raf = 0; }
    to(target, { response = 0.38, damping = 1, velocity, precision = 0.05, done } = {}) {
      this.stop();
      if (velocity !== undefined) this.vel = velocity;
      if (reduce.matches) { this.v = target; this.vel = 0; this.emit(); done?.(); return; }
      const k = (2 * Math.PI / response) ** 2, c = (4 * Math.PI * damping) / response;
      let last = performance.now();
      const step = (t) => {
        const dt = Math.min(0.05, (t - last) / 1000); last = t;
        for (let i = 0; i < 8; i++) { const h = dt / 8; this.vel += (-k * (this.v - target) - c * this.vel) * h; this.v += this.vel * h; }
        if (Math.abs(this.v - target) < precision && Math.abs(this.vel) < precision * 10) { this.v = target; this.vel = 0; this.emit(); this.raf = 0; done?.(); return; }
        this.emit(); this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
    }
  }

  // The values that are used, and why.
  const springs = {
    ui:     { response: 0.38, damping: 1 },    // panels, thumbs, anything that just moves: no bounce
    sheet:  { response: 0.3, damping: 0.85 },  // a sheet released by a flick: a little life
    camera: { response: 0.45, damping: 1 },    // zoom and pan of a canvas
    lift:   { response: 0.22, damping: 0.7 },  // the picked-up thing scaling up under the finger
  };

  // Where a flick comes to rest (Apple's projection), and soft resistance past an edge.
  const project = (v, d = 0.998) => ((v / 1000) * d) / (1 - d);
  const rubber = (over, dim, c = 0.55) => (over * dim * c) / (dim + c * Math.abs(over));

  // Pointer speed from the last ~100 ms of samples (px/s).
  const tracker = () => {
    const pts = [];
    return {
      add(x, y) { const t = performance.now(); pts.push({ x, y, t }); while (pts.length > 2 && t - pts[0].t > 100) pts.shift(); },
      vel() { if (pts.length < 2) return [0, 0]; const a = pts[0], b = pts[pts.length - 1], dt = (b.t - a.t) / 1000 || 1; return [(b.x - a.x) / dt, (b.y - a.y) / dt]; },
      reset() { pts.length = 0; },
    };
  };

  // Bottom sheet stops, as a share of the sheet's height hidden: full, half, closed.
  const detents = { full: 0.02, half: 0.5, closed: 1 };
  // Pick the stop nearest to where the flick would land.
  const nearestDetent = (pos, velocity, h) => {
    const landing = pos + project(velocity) / h;
    return Object.entries(detents).reduce((a, b) => (Math.abs(b[1] - landing) < Math.abs(a[1] - landing) ? b : a))[0];
  };

  // Segmented control: the thumb springs under the chosen button.
  function segmented(el, onPick) {
    const thumb = el.querySelector('.thumb'), x = new Value(0), w = new Value(0);
    x.on((v) => { thumb.style.transform = `translateX(${v}px)`; });
    w.on((v) => { thumb.style.width = `${v}px`; });
    const place = (btn, animate) => {
      el.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === btn));
      const to = btn.offsetLeft - 2;
      if (animate) { x.to(to, springs.ui); w.to(btn.offsetWidth, springs.ui); } else { x.set(to); w.set(btn.offsetWidth); }
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { place(b, true); onPick?.(b.dataset.value); } });
    place(el.querySelector('[aria-pressed="true"]') || el.querySelector('button'), false);
  }

  // Theme switch: one view-transition cross-fade (or eased colours where unsupported). Reduce motion: instant.
  function switchTheme(apply) {
    const root = document.documentElement;
    if (reduce.matches) return apply();
    if (!document.startViewTransition) { root.classList.add('theme-fade'); apply(); setTimeout(() => root.classList.remove('theme-fade'), 350); return; }
    document.startViewTransition(apply);
  }

  // Readable text on any user colour: black or white, by WCAG relative luminance.
  function inkOn(hex) {
    const n = parseInt(hex.slice(1), 16), ch = [n >> 16, (n >> 8) & 255, n & 255].map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
    const L = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
    return (L + 0.05) / 0.05 > 1.05 / (L + 0.05) ? '#000' : '#fff';
  }

  // Press then land: the drop target dips while held over, then bounces when the item lands.
  function land(el) { el.classList.remove('landed'); void el.getBBox?.(); el.classList.add('landed'); setTimeout(() => el.classList.remove('landed'), 320); }

  // Error feedback that says "no" without words.
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  window.Motion = { Value, springs, project, rubber, tracker, detents, nearestDetent, segmented, switchTheme, inkOn, land, shake, reduce };
})();
