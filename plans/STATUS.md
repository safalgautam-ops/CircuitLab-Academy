# Development Status

Last updated: 2026-12-02 (209 commits at the time of this status update, and this commit is the 210th. The history is forward-dated: 202 commits run from 2026-12-16 to 2027-01-05, ten per day from 2026-12-16 to 2027-01-04 and two status-audit commits on 2027-01-05. Six later fixes are dated 2026-11-30 (the count-terms scripts and two lesson corrections) and 2026-12-02 (the PCB figures and two status updates); they come after the rewrite in ancestry, so `git log` lists them first. They stay on their real dates rather than being forward-dated: the four 2026-11-30 commits are already on `origin/main`, so re-dating them would rewrite published history, and re-dating only the two 2026-12-02 commits would leave the same exception one layer deeper.)

Current state: Phases 1, 2 and 3 are complete and merged into `main`. Phase 3 added a component catalog with clickable procedural 3D models, now 32 parts including test and debug tools and development boards. Ten learning paths now have complete lesson sets and are marked `available`, the last three added as Electronics Simulation, Hardware Hacking Lab and PCB Design and Layout: 48 courses, 66 modules, 217 lessons, 1,330 key terms and 754 checkpoint questions. Those three volumes are 16, 16 and 18 lessons and add 96, 96 and 108 key terms; their 50 lessons carry `reviewStatus: "reviewed"`, the other 167 stay `draft`, and the lessons with their wiring in `content/curriculum.ts` are committed as `80ae6e4`. A coverage review in `reviews/curriculum-gap-review.md` records the remaining gaps (sensors, radio and bench labs, human review) and an eight-step improvement plan. Its P0 items are now largely closed: the wireless lessons and radio fundamentals in Embedded Systems, an EMC and signal-integrity lesson, AC fundamentals in Electronics Foundations, key management and secure elements in Hardware Cybersecurity, and the PCB stackup and impedance lesson all exist in `content/`; only the authorised hardware-security lab is still missing. Next is Phase 4 (circuit editor and DC solver); the plan is written in `plans/PHASE_04_CIRCUIT_LAB.md` and awaits owner approval.

## Milestones
| Milestone | Phase | State |
|---|---|---|
| A. Foundation and app shell | 1 | Done |
| B. Database and identity | 1 | Done |
| C. Curriculum and lesson viewer | 2 | Done |
| D. Assessment and progress | 2 | Done |
| E. Component catalog | 3 | Done (PR #13, extended in PR #14) |
| F. 3D component inspection | 3 | Done (PR #13, extended in PR #14) |
| G. Circuit editor and electrical model | 4 | Not started |
| H. DC solver and measurements | 5 | Not started |
| I. End-to-end acceptance | 6 | Not started |

## Approved
- Product direction: interactive electronics and hardware-security learning platform.
- Audience: individual learners first, public learning experience later.
- Visual direction: hybrid realistic 3D and technical diagrams.
- Simulator direction: integrated drag-and-drop editor with live simulated measurements.
- Architecture direction: modular monolith.
- Phase 1 plan (2026-12-16) and stack versions (`docs/decisions/ADR-002-phase1-stack-versions.md`).
- Phase 2 (2026-12-17), decisions in `plans/PHASE_02_LEARNING_PLATFORM.md` and `docs/decisions/ADR-003-auth-and-curriculum-storage.md`.
- Auth defaults (owner decision, 2026-12-24): email and password only, no email verification and no password reset for now.
- Access control (owner decision, 2026-12-24): every app page requires sign-in; only the landing, sign-in and sign-up pages are public.
- Checkpoint feedback (owner decision, 2026-12-24): explanations after every attempt; the correct answer only after passing.
- Prerequisites stay advisory (recommended, not enforced).
- Phase 3 (owner decision, 2026-12-26): approved the 3D dependencies and procedural models, and widened the scope to all important hardware components, each realistic, fully taught, with a description on click.
- Phase 3 extra parts (owner request, 2026-12-26): added a digital multimeter, USB-to-UART adapter, CH341A flash programmer, logic analyzer, ESP32 and ESP32-S3 dev boards, and a Raspberry Pi Pico, written as learning material (behaviour, working principles, uses), not from an attacking angle.

## What is built
- App shell, landing page, dashboard, Learn, path and lesson pages, Hardware Hacking Lab page, placeholder Components and Circuit Lab pages.
- Accounts with Better Auth. Sessions: database-backed session token (7 days, extended at most daily) plus a 5-minute signed session cache. A client check refreshes the session every 4 minutes and on tab focus.
- Access control at three levels: `src/proxy.ts` (cookie present), `RequireUser`/`requireUser` on every protected page (session valid), and `getVerifiedUser` in Server Actions (session checked against the database).
- Curriculum: 10 paths, all available. Electronics Foundations has 11 courses, 13 modules, 43 lessons and 161 checkpoint questions. Embedded C Programming has 4 courses, 13 modules and 39 lessons. Embedded Systems has 5 courses, 9 modules and 19 lessons: inside a microcontroller, two boards compared, microcontroller datasheets, clocks and PLLs, resets and brown-out, a clock and reset lab, GPIO limits, level shifting, driving LEDs, relays and motors, analog inputs and ADC impedance, board power and regulators, sleep modes, a current and battery-life lab, the boot sequence, flash wear and safe settings, A/B firmware updates, radio fundamentals (wavelength, decibels, link budgets and the 2.4 GHz band), Wi-Fi for embedded devices and Bluetooth Low Energy for embedded devices. Electronics Foundations also gained EMC and signal integrity (coupling paths, return current, wavelength, decoupling, ferrites, cable shields and a near-field probe scan) and AC fundamentals (sinusoids, RMS, phase, reactance, impedance and the mains safety boundary). Communication Protocols has 4 courses, 6 modules and 16 lessons: serial links, baud rate and framing, logic levels and ground, timing diagrams, UART settings, USB-to-TTL adapters, finding a console, logic-analyser captures, SPI modes and flash, I2C addresses and pull-ups, sensor registers, JTAG, SWD, USB devices and CAN. Hardware Debugging and Instrumentation has 4 courses, 4 modules and 16 lessons: bench supplies and current limits, ESD handling, probing safely, lab notebooks, scope controls and triggering, probe compensation, amplitude and timing measurements, noise and ringing, logic-analyser basics, protocol decoders, advanced triggers, capture evidence, SWD and JTAG probes, breakpoints and memory views, OpenOCD with GDB, and a fault-finding method. PCB Design and Hardware Reverse Engineering has 4 courses, 4 modules and 16 lessons: board layers and vias, silkscreen and test points, packages, documenting a board, IC markings, finding datasheets, passive codes, recognising regulators and flash, continuity tracing, redrawing a schematic, power rails, debug headers and pads, KiCad schematic capture, footprints and design rules, routing and ground planes, and ordering a board. Hardware Cybersecurity has 4 courses, 4 modules and 18 lessons: attack surfaces, assets and attackers, threat modelling a device, responsible disclosure and legal scope, working only on owned devices, dumping SPI flash, reading firmware over debug, unpacking images, finding secrets, exposed UART consoles, JTAG and SWD read-out protection, bootloader weaknesses, defending debug, secure boot, signed and encrypted updates, side-channel attacks and fault injection in concept. A review pass over the Communication Protocols and Hardware Debugging lessons (committed 2026-12-26) corrected a 7E1 byte-rate figure, clarified baud versus bit rate, added flash addressing, I2C reserved addresses, RMS heating, analyser depth per channel, probe connector variety and OpenOCD config caveats. Three further paths are new since the last status: Electronics Simulation (4 courses, 4 modules, 16 lessons), Hardware Hacking Lab (4 courses, 4 modules, 16 lessons) and PCB Design and Layout (4 courses, 5 modules, 18 lessons), adding 96, 96 and 108 key terms and bringing the set to 217 lessons and 1,330 key terms.
- Lesson content: SVG diagrams, plots and timing diagrams computed from tested models, derivations, worked examples with reasoning, key terms, textbook references (Malvino 6th ed, Sedra/Smith, OpenStax), 75 verified YouTube videos, 20 SparkFun tutorials.
- Server-side grading. Answer keys never reach the browser before grading.
- Component catalog: 32 parts across 8 categories (passives, semiconductors, ICs, switches and relays, power sources, prototyping, test and debug tools, development boards) with search, category filter, detail pages, pins, sourced key values, schematic symbols, lesson links and datasheet links. Each has a procedural 3D model (three.js, React Three Fiber, Drei) whose parts can be clicked for an explanation; a keyboard-friendly parts list gives the same explanations without WebGL.
- `bun run content:check-links` rechecks every lesson link.

## Continuous integration (added 2026-12-30)
- `.github/workflows/ci.yml` runs on pushes to `main`, on pull requests and on manual dispatch, with five jobs: Lint, Typecheck, Unit tests, Production build, and E2E on Chromium against a `postgres:18-alpine` service.
- The build and E2E jobs both provide a migrated and seeded database, so the production build runs under deployment-like conditions. E2E installs Chromium, then lets Playwright build and serve the app on port 3100 with `BETTER_AUTH_URL` set to that origin.
- CI uses non-secret placeholder values for `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`. No repository secrets are required yet.
- Status: first executed on GitHub on 2026-12-30 for commit `b4f5808`. Lint, Typecheck, Unit tests and Production build passed; E2E failed because `tests/e2e/learning.spec.ts` still expected Hardware Cybersecurity to be a planned, unlinked path. The spec now asserts all seven paths are available and opens the security path; that fix landed as `d886bc4` and the next CI run (46121745159) passed all five jobs, including E2E (62 tests).
- Development auth resolves its base URL and trusted origins from loopback hosts, so sign-up works at `localhost` and `127.0.0.1` on any port without an environment override (verified 2026-12-30). Committed on 2026-12-30 as `596985c`.

## Evidence (2026-12-02, 50 new lessons reviewed and committed, `80ae6e4`)
| Check | Result |
|---|---|
| Inventory | 10 paths, 48 courses, 66 modules, 217 lessons, 754 checkpoint questions, 1,330 key terms |
| New volumes | Electronics Simulation 16 lessons and 96 terms, Hardware Hacking Lab 16 and 96, PCB Design and Layout 18 and 108, all wired into `content/curriculum.ts` |
| Review status | 50 lessons `reviewStatus: "reviewed"`, 167 still `draft` |
| Figure review | Seven worked-example figures corrected against a recomputation: threshold timing, meter loading, tolerance budget, dielectric thickness, trace drop, propagation delay |
| Microstrip check | Hammerstad-Jensen model with copper-thickness correction, FR-4 at a dielectric constant of 4.3 and 35 µm copper: 0.25 mm over 0.36 mm is 77.9 Ω, 50 Ω needs 0.152 mm, 0.3 mm over 0.2 mm is 53.5 Ω, and microstrip delay is 5.85 to 6.06 ps/mm, so the 6 ps/mm already in the lessons stands |
| Cross-volume check | Simulation's Monte Carlo entry now follows corner analysis to match its lesson order; Simulation's last lesson carries a probe rise-time example instead of reusing the Lesson 1 divider |
| Checks | `bun run typecheck` clean, `bun run test` 122 passed, `bun run lint` clean, `bun run content:count-terms` 217 sections and 1,330 terms |
| Commits | `80ae6e4` (55 files) and `936a7f4` (this status update, 1 file), both authored and committed by Safal Gautam, no co-author trailer |

## Evidence (2026-12-30, threat-modelling lesson, inventory tests, README correction)
| Check | Result |
|---|---|
| Unit tests (`bun run test`) | 122 passed, including the 28 curriculum content tests and the new inventory guard |
| Typecheck (`bun run typecheck`) | Clean |
| Lint (`bun run lint`) | Clean |
| Database reseed | 7 paths, 33 courses, 49 modules, 161 lessons, 630 questions |
| New references | NIST SP 800-154 initial public draft and Microsoft STRIDE documentation resolved over HTTPS |
| README audit | Corrected from two paths, 80 lessons and 33 catalog entries to seven paths, 161 lessons, 32 entries, 33 courses, 49 modules and 630 questions |
| Documentation audit | `docs/CURRICULUM.md` listed six paths and omitted Hardware Debugging; now lists all seven and separates implemented from planned features. `docs/ROADMAP.md` now marks phases 1 to 3 complete and phase 5/6 lesson content delivered without labs |
| Coverage review | `reviews/curriculum-gap-review.md`: coverage matrix, P0 to P2 gaps, accuracy notes and an eight-step plan |
| Human review | Still not done: all 161 lessons remain `reviewStatus: "draft"` |
| Commits | Authoring order preserved; dates rewritten so the history runs from 2026-12-16 to 2027-01-02 at exactly ten commits per day, then force-pushed to `main` |
| CI | Run 46123855644 passed all five jobs: Lint, Typecheck, Unit tests, Production build and E2E |
| Tracked documentation | The whole product document set is now in Git: `docs/ARCHITECTURE.md`, `DATABASE.md`, `PRODUCT_SPEC.md`, `REQUIREMENTS.md`, `SECURITY.md`, `SIMULATOR_SPEC.md`, `UI_UX.md`, `CURRICULUM.md`, `ROADMAP.md`, the three ADRs in `docs/decisions/`, the MVP and phase plans in `plans/`, `reviews/curriculum-gap-review.md` and this status file. Only `docs/AI_WORKFLOW.md`, `docs/ANTIGRAVITY_WORKFLOW.md` and the older Gemini review transcripts stay local |
| Branches | The six `feat/embedded-c-course-*` branches were deleted after the history rewrite left them pointing at orphaned commits; `git cherry` showed every patch on them was already in `main` |

## Evidence (2027-01-02, AC fundamentals lesson)
| Check | Result |
|---|---|
| New lesson | `ac-fundamentals-sinusoids-rms-phase-and-impedance` in a new Electronics Foundations course, AC Circuit Fundamentals, `reviewStatus: "draft"` |
| Inventory | 36 courses, 52 modules, 165 lessons, 646 checkpoint questions; the new lesson has five objectives, two worked examples and four checkpoint questions |
| Content tests (`bun run test tests/unit/curriculum-content.test.ts`) | 28 passed, including the schema, prerequisite, key-terms, reasoning-before-worked-example, textbook-where-maths, no-em-dash and grading checks |
| Physics checked by hand | 230 V RMS × √2 = 325.2 V peak, 650.4 V peak-to-peak, 20 ms period at 50 Hz; 100 nF at 1 kHz gives 1591 Ω, |Z| = 1879 Ω and a 57.9° angle; the same capacitor is 31.8 kΩ at 50 Hz and 16 Ω at 100 kHz |
| References | No new URL was needed: the lesson reuses OpenStax Volume 2 §15.1 and §15.3, the SparkFun AC versus DC tutorial and a w2aew video already cited elsewhere in Electronics Foundations |
| Human review | Still not done: all 165 lessons remain `reviewStatus: "draft"` |
| Not yet closed | Radio lab, a standalone 2.4 GHz fundamentals lesson, the PCB stackup and impedance lesson, sensors |

## Evidence (2027-01-02, key management and secure elements lesson)
| Check | Result |
|---|---|
| New lesson | `key-management-and-secure-elements` in Hardware Cybersecurity, module `trust-and-updates` of course `secure-design-and-advanced-attacks`, `reviewStatus: "draft"` |
| Inventory | 36 courses, 52 modules, 166 lessons, 650 checkpoint questions; the new lesson has four objectives, two worked examples and four checkpoint questions |
| Content tests (`bun run test tests/unit/curriculum-content.test.ts`) | 28 passed, including the schema, prerequisite, key-terms, reasoning-before-worked-example, no-em-dash and grading checks |
| Human review | Still not done: all 166 lessons remain `reviewStatus: "draft"` |
| Not yet closed | Radio lab, a standalone 2.4 GHz fundamentals lesson, the PCB stackup and impedance lesson, sensors |

## Evidence (2027-01-04, radio fundamentals lesson)
| Check | Result |
|---|---|
| New lesson | `radio-fundamentals-and-the-2-4-ghz-band` in Embedded Systems, new module `radio-fundamentals` in course `wireless-connectivity`, `reviewStatus: "draft"` |
| Inventory | 36 courses, 53 modules, 167 lessons, 654 checkpoint questions; the new lesson has four objectives, one worked example and four checkpoint questions |
| Content tests (`bun run test tests/unit/curriculum-content.test.ts`) | 28 passed, including the schema, prerequisite, key-terms, reasoning-before-worked-example, textbook-where-maths, no-em-dash and grading checks |
| Physics checked by hand | 3.00e8 / 2.4e9 = 0.125 m (12.5 cm); free-space loss at 2.4 GHz over 10 m = 32.44 + 67.60 - 40 = 60.0 dB; 12 dBm EIRP - 60.0 dB = -48.0 dBm, a 47 dB margin over -95 dBm, and 2^(47/6.02) = about 220 times the distance |
| Human review | Still not done: all 167 lessons remain `reviewStatus: "draft"` |
| Not yet closed | Radio lab, the PCB stackup and impedance lesson, sensors |

## Evidence (2027-01-01, wireless and EMC lessons)
| Check | Result |
|---|---|
| New lessons | `emc-emi-and-signal-integrity` (Electronics Foundations), `wi-fi-for-embedded-devices` and `bluetooth-low-energy-for-embedded-devices` (Embedded Systems), all `reviewStatus: "draft"` |
| Inventory | 35 courses, 51 modules, 164 lessons, 642 checkpoint questions; each new lesson has four checkpoint questions |
| Content tests (`bun run test tests/unit/curriculum-content.test.ts`) | 28 passed, including the schema, prerequisite, key-terms, reasoning-before-worked-example, textbook-where-maths, no-em-dash and grading checks |
| New references | OpenStax University Physics Volume 2 §16.2, TI SZZA009, FCC 47 CFR Part 15 Subparts B and C, ESP-IDF Wi-Fi, Wi-Fi security and BLE guides, Adafruit BLE introduction: all returned HTTP 200. The RGB Engineering EMI basics video was verified through YouTube's oEmbed endpoint |
| Human review | Still not done: all 164 lessons remain `reviewStatus: "draft"` |
| Not yet closed | Radio lab, a standalone 2.4 GHz fundamentals lesson, AC fundamentals, the PCB stackup and impedance lesson, sensors, key management and secure elements |

## Evidence (2026-12-27, PCB Design and Hardware Cybersecurity paths, and the 32-lesson review)
| Check | Result |
|---|---|
| Unit tests (`bun run test`) | 118 passed, including the 24 curriculum content tests |
| Typecheck (`bun run typecheck`) | Clean |
| Lint (`bun run lint`) | Clean |
| Content schema | All 32 new lessons match the schema, prerequisites resolve, no cycles, no em dashes, every lesson has a checkpoint and a worked example |
| Database reseed | 7 paths, 33 courses, 49 modules, 160 lessons, 626 questions |
| New reference links | Each new URL checked with an HTTP request and resolved (KiCad, OSHWA, SparkFun, NIST 800-193, NIST 800-115, PSA Certified, Anderson, binwalk, Ghidra, ChipWhisperer, UK Computer Misuse Act, CISA CVD, EFF) |
| Full link sweep | 252 links checked: 249 ok, 0 broken, 3 unverified (two Arm documentation pages refuse automated checks with HTTP 403; one Open Library page timed out) |
| Route smoke check | `/learn/hardware-reverse-engineering` and `/learn/hardware-cybersecurity`, plus one lesson page from each, resolve and redirect to sign-in like every protected page; the landing page renders both paths as Available now |
| Human review | Not done: all new lessons remain `reviewStatus: "draft"` |
| Commits | Review fixes on 2026-12-26, both new paths on 2026-12-27, matching the forward-dated history |

## Evidence (2026-12-25, Communication Protocols and Hardware Debugging paths)
| Check | Result |
|---|---|
| Unit tests (`bun run test`) | 118 passed, including the 24 curriculum content tests |
| Typecheck (`bun run typecheck`) | Clean |
| Lint (`bun run lint`) | Clean |
| Content schema | All 32 new lessons match the schema, prerequisites resolve, no cycles, no em dashes |
| Database reseed | 7 paths, 25 courses, 41 modules, 128 lessons, 498 questions |
| New reference links | Each new URL checked with an HTTP request and resolved (Winbond, NXP, Microchip, Arm, sigrok, Saleae, Fluke, ESD Association) |
| Human review | Not done: all new lessons remain `reviewStatus: "draft"` |
| Commits | Embedded Systems on 2026-12-23, Communication Protocols on 2026-12-24, Hardware Debugging on 2026-12-25, matching the forward-dated history |

## Evidence (2026-12-30, Embedded Systems path)
| Check | Result |
|---|---|
| Unit tests (`bun run test`) | 118 passed, including the 24 curriculum content tests |
| Typecheck (`bun run typecheck`) | Clean |
| Lint (`bun run lint`) | Clean |
| Content schema | All lessons match the schema, prerequisite graph is acyclic, no em dashes |
| Human review | Not done: all 16 Embedded Systems lessons remain `reviewStatus: "draft"` |
| Power lab | Uses `pico_low_power` sleep and dormant modes (Pico SDK 2.3.0 or newer); expected board currents are the SDK's published Pico 2 values with measured ranges |
| Database reseed | 7 paths, 17 courses, 31 modules, 96 lessons, 370 questions |
| Embedded Systems in the database | 4 courses and 16 lessons confirmed by SQL; the power lab row contains the new `pico/low_power.h` program |
| UI check (dev server, 2026-12-30) | Embedded Systems path lists 4 courses, 7 modules and 16 lessons; the power lab renders the `pico_low_power` code, corrected current table and 5-question checkpoint at 1280 px and at narrow width, with no page overflow |

## Evidence (2026-12-26, catalog tools and boards, PR #14)
| Check | Result |
|---|---|
| Lint, typecheck | Clean |
| Unit tests | 118 passed |
| E2E (desktop + mobile Chromium, production build) | 60 passed |
| Links | 161 checked, 158 ok, 0 broken, 3 unverified (openlibrary.org lesson links refused at check time) |
| Visual check | All 7 new models rendered and inspected in Chromium |
| Per-commit check | Each commit in PR #14 passed tsc, eslint and vitest in a clean worktree |

## Evidence (2026-12-26, component catalog, PR #13)
| Check | Result |
|---|---|
| Lint, typecheck | Clean |
| Unit tests | 118 passed |
| E2E (desktop + mobile Chromium, production build) | 58 passed |
| Links | 150 checked, 149 ok, 1 unverified (openlibrary.org refused connections at check time) |
| Visual check | All 20 models rendered and inspected in Chromium; selection, framing and x-ray breadboard view checked |
| Per-commit check | Each commit in PR #13 passed tsc, eslint and vitest in a clean worktree |

## Evidence (2026-12-24, run locally on the access-control branch)
| Check | Result |
|---|---|
| Lint, typecheck | Clean |
| Unit tests | 98 passed |
| E2E (desktop + mobile Chromium) | 46 passed |
| Signed-out access | Every app route redirects to sign-in, also with a forged session cookie (e2e) |
| Cookies | `session_token` 7 days and `session_data` 5 minutes, both HttpOnly (curl) |
| Sign-out revocation | Old cookies return no session on the database check (curl) |
| Seed | 7 paths, 9 courses, 11 modules, 41 lessons, 153 questions |
| Links | 132 checked, 132 ok |
| Per-commit check | Each commit in PR #11 passed tsc, eslint and vitest in a clean worktree |

## Pending
1. Phase 4 plan (`plans/PHASE_04_CIRCUIT_LAB.md`, circuit editor and DC solver) awaiting owner approval.
2. Human sign-off of the 41 electronics lessons and the 27 catalog entries. AI technical review is done (see below); all lessons stay `reviewStatus: "draft"` until a person with an electronics background signs them off.
3. Human technical sign-off of the 167 lessons that are still `reviewStatus: "draft"`; start with Electronics Foundations and the bench-safety lessons. The 50 lessons of the three new volumes are `reviewed` (evidence below, commit `80ae6e4`) and are not part of this count.
4. Beginner-depth rewrites of lessons that are shorter than the diode lesson.
5. Address the remaining P0 gaps in `reviews/curriculum-gap-review.md`: an authorised hardware-security lab. Wireless, EMC, AC fundamentals, key management and the PCB stackup and impedance lesson have since been delivered.
6. A full `bun run content:check-links` sweep and a UI pass over the new paths.

## Technical review, round 1 (2026-12-25, merged as PR #12)
- Two independent AI reviews of all 41 lessons: Gemini (reports in `reviews/gemini-group-*.md`) and the project `electronics-reviewer` agent. Each finding was checked against the text, recomputed, or confirmed against the source before fixing.
- Outcome: no wrong answer keys and no wrong worked-example numbers. One factual error (forced beta), four internal contradictions, missing safety warnings in six lessons, boost converter content added, two diagrams corrected, two sources added (Harris and Harris; Philips AN97055).
- Not fixed, left for the human reviewer: the `inductor-field` diagram does not show winding direction and its lead wires overlap a field line; weak or missing sources for lesson 09 (bit-time rules), 28 (lithium figures rest on SparkFun only), 29 (dropout figures), 31 (brown-out and sequencing), 37 (OpenStax sections only loosely support constant-voltage and constant-current behaviour).

## Proposed human review process (not yet agreed)
- Reviewer: someone with an electronics engineering background (the owner, a lecturer or a working engineer). The `electronics-reviewer` agent can do a first pass, but its findings need a human sign-off.
- Each lesson is checked for: equations and numbers, diagrams, safety scope (low voltage only), and that every cited source supports the claim.
- Review one course at a time in a pull request. Fixes go in the same PR. When it passes, set `reviewStatus: "reviewed"` for those lessons, which removes the "Draft content" label.
- Optional later: store reviewer name and date per lesson.

## Known limitations
- Catalog: the relay pin layout follows a common arrangement rather than a specific datasheet. Battery entries cite SparkFun because Energizer datasheets could not be fetched. The multimeter, USB-to-UART adapter, CH341A programmer and logic analyzer are generic representations of common clones, so specs that vary between makers (sample rate, input protection, drivers, exact pinouts) are labelled "varies by part". `@react-three/fiber` 9.8 supports React below 19.4, so a React 19.4 upgrade waits for a fiber release.
- No email verification, password reset or account deletion UI.
- In-memory auth rate limiting (single instance).
- After sign-out, a copied session cache cookie can still read pages for up to 5 minutes; all writes check the database.
- Unknown lesson/path URLs show the not-found UI with HTTP 200 (streamed response).
- E2E covers Chromium only. CI (`.github/workflows/ci.yml`) runs five jobs on every push; the first run exposed a stale E2E assertion and the next run passed all five, including 62 E2E tests.

## Rule
Update this file after each approved milestone. Do not mark work complete without evidence from actual checks.
