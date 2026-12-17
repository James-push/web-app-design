# Motion

## Springs (`Motion.springs`)
| Preset | response | damping | For |
| --- | --- | --- | --- |
| `ui` | 0.38 | 1 | panels, thumbs, anything that just moves |
| `sheet` | 0.3 | 0.85 | a sheet or banner released by a flick |
| `camera` | 0.45 | 1 | zooming and panning a large view |
| `lift` | 0.22 | 0.7 | the picked-up thing growing under the finger |

`new Motion.Value(v).on(fn).to(target, preset)` always starts from the current value and speed, so a moving
thing can be grabbed and sent elsewhere mid-flight. Pass `velocity` from `Motion.tracker().vel()` on release.

## Flicks and edges
`Motion.project(v)` gives where a flick would come to rest; pick the snap point nearest that
(`Motion.nearestDetent(pos, v, height)` for sheets). Past an edge, follow with `Motion.rubber(over, size)`.

## CSS timing
Press feedback 100ms ease-out. Colour/hover 150–250ms. Panels `--ease-out` (.45s for the shell columns).
Pop-ins (menu, dialog, hover card) `--ease-pop` .18–.26s from scale .94–.97. Theme switch: one view-transition
cross-fade (`Motion.switchTheme`).

## Drag and drop
Works for any drop target (a list, a folder, a nav entry). The slot classes come from the optional board add-on.
1. Press: the ghost appears at the grab offset and springs to 1.06 (`lift`); the source dims to .3.
2. While dragging: the container gets `.is-dragging`; valid slots get `.is-target` and breathe (1.1s stroke
   pulse); the slot under the pointer gets `.is-hot` and dips to .9 with `--ease-bounce`; the rest fade to .35.
3. Holding over a sidebar entry for a moment opens it (`.drop-over`); on a board, zoom out while dragging so
   targets are in view.
4. Drop: remove the ghost, `Motion.land(slot)` (scale .86 → 1.05 → 1), and show the Undo banner.
5. Dropped nowhere: the ghost springs back to where it came from.

## Reduced motion
Springs jump to the end; CSS durations collapse (in `components.css`). Information never depends on motion: a
moved item still shows the banner, a theme still switches.
