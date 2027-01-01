# UI / UX Direction

## Visual direction
A hybrid engineering-learning interface:
- Clean, readable light surfaces for lessons and long-form learning.
- Dark graphite/navy workspace for circuit editing and technical tools.
- Restrained color: neutral base, green for verified, amber for caution, red for electrical errors.
- Realistic 3D component inspection paired with accurate schematic/technical diagrams.

## Navigation
Dashboard, Learn, Components, Circuit Lab, Hardware, Protocols, Security Lab, Notebook.

Hide or mark future sections as coming later; do not ship dead navigation.

## MVP screens
- Landing page
- Dashboard
- Learning path/course/lesson pages
- Component catalog and detail
- Circuit Lab
- Progress page
- Notebook only if included in approved scope

## Circuit workspace
- Left: component palette and search.
- Center: schematic canvas.
- Right: selected component properties.
- Bottom/side: measurements, validation and simulation results.
- Controls: run, stop/reset, save, undo/redo where supported.

## Interaction principles
- Show units with all electrical quantities.
- Explain errors in plain language and identify the affected component/node.
- Never use color alone to convey state.
- Provide keyboard alternatives for important actions.
- Make loading and empty states intentional.
- Lazy-load 3D models and provide a useful fallback diagram.
