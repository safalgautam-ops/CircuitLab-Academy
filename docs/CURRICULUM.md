# Curriculum

## Learning paths

The authored curriculum has ten paths. All of them are `available`; the 50 lessons of the three newest paths are `reviewed` against their worked examples, and the other 167 are still `draft` until a person with the relevant background signs them off.

| Path | Courses | Lessons | Focus |
|---|---|---|---|
| Electronics Foundations | 11 | 43 | DC circuits, capacitance, semiconductors, transistors, digital logic, inductors, power, analog electronics, bench skills, AC fundamentals and EMC |
| Embedded C Programming | 4 | 39 | C and memory, registers and bare-metal RP2350 work, interrupts, timers, DMA, watchdog and an introductory RTOS lab |
| Embedded Systems | 5 | 19 | Microcontroller anatomy, clocks and reset, I/O limits, power and sleep, boot, flash, firmware updates, radio fundamentals, Wi-Fi and BLE |
| Communication Protocols | 4 | 16 | Serial links, UART, SPI, I2C, JTAG, SWD, USB and CAN |
| Hardware Debugging and Instrumentation | 4 | 16 | Safe bench setup, oscilloscopes, logic analysers, debug probes and a fault-finding method |
| PCB Design and Hardware Reverse Engineering | 4 | 16 | Board anatomy, part identification, net tracing, KiCad capture, routing and ordering |
| Hardware Cybersecurity | 4 | 18 | Threat modelling, firmware extraction and analysis, debug interfaces, bootloaders, secure boot, signed updates, side channels, fault injection and key management |
| Electronics Simulation | 4 | 16 | SPICE analyses, device models, time step and convergence, tolerance and Monte Carlo, thermal and signal-integrity models, and where simulation stops |
| Hardware Hacking Lab | 4 | 16 | Rules and consent, teardown, debug ports, flash and firmware extraction, fault injection, side channels, bus replay and reporting |
| PCB Design and Layout | 4 | 18 | Stackup, return paths, current capacity, controlled impedance, high-speed routing, placement, power distribution, DFM, EMC, thermal and fab outputs |

Totals: 48 courses, 66 modules, 217 lessons, 754 checkpoint questions and 1,330 key terms. The component catalog holds 32 entries across 8 categories.

## Suggested progression

Electronics Foundations, then Embedded C Programming and Embedded Systems, then Communication Protocols and Hardware Debugging, then PCB Design and Hardware Reverse Engineering and PCB Design and Layout, then Hardware Cybersecurity and Hardware Hacking Lab. Electronics Simulation supports the circuit, signal-integrity and lab work throughout. Prerequisites are advisory and are shown on each lesson; they are not enforced.

## What is implemented

- Structured lesson blocks: headings, paragraphs, lists, callouts, tables, key terms, reasoning, worked examples, equations, derivations, SVG diagrams and C, makefile, linker and shell listings.
- Per-lesson objectives, prerequisites, estimated time, resource references and a graded checkpoint.
- Server-side grading. Answer keys are not sent to the browser before grading.
- Saved per-lesson progress and a learner dashboard.
- A component catalog with 32 reference entries, sourced values, pin tables, datasheet links and procedural 3D models.

## Not implemented yet

- Interactive visualization beyond the Ohm's law calculator; most diagrams are static SVG.
- A circuit simulator, simulation exercises and saved circuit versions (Phase 4).
- Hands-on lab delivery, firmware execution and challenge environments. The Hardware Hacking Lab page is a preview.
- Per-objective evidence and the verification states listed below; progress is currently recorded per lesson.
- Email verification, password reset and account deletion.
- A human technical review of most lessons: 50 are `reviewed` and 167 remain `draft`.

## Lesson template

The authoring target for a lesson, and what exists today:

- Learning objectives (written for every lesson)
- Prerequisites (written for every lesson)
- Concept introduction (written)
- Explanation with diagrams (written, static SVG)
- Interactive visualization (only the Ohm's law calculator)
- Real-world example and common mistakes (written as prose and callouts)
- Simulation exercise (not implemented)
- Knowledge assessment (written, multiple choice and numeric)
- Physical experiment instructions (written for selected labs, not delivered or verified in-app)
- Completion criteria (a lesson checkpoint; not per objective)
- References and datasheets (written for every lesson)
- Technical review state (draft or reviewed; 50 reviewed, 167 draft)

## Verification states

These states are a product goal, not stored data yet:

- Not started
- Learning
- Theory verified
- Simulation verified
- Physical verification pending
- Physically verified

Do not represent opening a lesson as mastery. Record evidence per learning objective where feasible.

## Curriculum review

The coverage review in `reviews/curriculum-gap-review.md` records what the ten paths cover, what is still missing (sensors, and lab delivery), and a prioritised improvement plan. Read it before adding lessons so that new content closes a named gap instead of widening the catalogue.
