# Curriculum coverage and improvement review

Review date: 2026-12-30 (repo history is forward-dated; see `plans/STATUS.md`).

Scope: ten learning paths, 48 courses, 66 modules, 217 lessons, 754 checkpoint questions, 1,330 key terms and 32 catalog entries. This review covers syllabus coverage, electronics accuracy, hardware-security coverage and the learner experience. It is a desk review: 50 of the 217 lessons carry `reviewStatus: "reviewed"` (the three newest volumes) and the other 167 remain `draft`; no physical lab has been run against the written instructions.

## Verdict

The breadth is now credible for a first release. A learner can start from Ohm's law, write bare-metal C for an RP2350, bring up SPI and I2C, debug with a scope and a logic analyser, read a board, design a simple PCB, and finish with a structured hardware-security path. The sequencing is sensible and the later paths reuse shared references instead of inventing sources.

The weakness is no longer "not enough paths". It is depth in the places that separate a reading course from a hardware course: radio, sensors, EMC, hands-on labs and human review. Three of those are P0 below because they affect whether the academy's claims are honest.

## Coverage matrix

| Path | Lessons | Strongest material | Main gap | Verdict |
|---|---|---|---|---|
| Electronics Foundations | 43 | DC laws, diodes, transistors, logic, power, bench skills; worked maths and sourced values | No sensors; lesson length varies from 8 to 43 blocks (AC, EMC, phase and impedance added since this review) | Strong base, uneven depth |
| Embedded C Programming | 39 | Memory model, pointers, registers, linker script, startup code, interrupts, DMA, RTOS | No CMake, static analysis/MISRA, atomics or memory barriers, stack sizing | Strong, missing modern tooling |
| Embedded Systems | 5 courses / 19 | Clocks, reset, GPIO limits, level shifting, power, boot, flash, A/B updates, radio fundamentals, Wi-Fi and BLE | No sensor interfacing beyond an LDR example, no TrustZone-M or MPU | Solid core with the connected-device layer, sensor depth still missing |
| Communication Protocols | 16 | UART framing, SPI modes, I2C addressing, JTAG TAP, SWD, USB, CAN | No RS-485/Modbus, 1-Wire, I2S, CAN FD/LIN or Ethernet overview; no bus termination practice | Good for board-level buses |
| Hardware Debugging | 16 | Scope and logic-analyser workflow, probe grounding, OpenOCD/GDB, fault method | No power-integrity/ripple measurement, thermal debugging, SCPI automation or boundary scan | Good method, narrow instrument set |
| PCB Design and Reverse Engineering | 16 | Board reading, markings, continuity tracing, KiCad flow, routing, ordering | No differential pairs, DFM/DFA, BOM sourcing, test fixtures or certification (stackup and controlled impedance are now covered in the PCB Design and Layout path) | Good beginner flow, not production design |
| Electronics Simulation | 16 | SPICE analyses, device models, convergence, tolerance corners, thermal and signal-integrity simulation, simulation-as-test | No hands-on simulator lab on the learner's own bench; all lessons are drafts except the 50 reviewed in the three newest volumes | Strong conceptual depth, practice still thin |
| Hardware Hacking Lab | 16 | Lawful scope, board survey, debug-port and flash extraction, glitching, side channels, patching, reporting | No authorised practice target board or evidence rubric (P0 item 2 still open); all lessons are drafts except the 50 reviewed in the three newest volumes | Strong concepts, thin practice |
| PCB Design and Layout | 18 | Stackup and controlled impedance, return paths, traces and current, high-speed routing, placement, power distribution, vias, DFM, EMC-aware layout, thermal design, testability | No differential-pair length matching lab, no certification overview, no BOM sourcing drill | Production-oriented design, still a draft for human review |
| Hardware Cybersecurity | 18 | Threat modelling, legal scope, flash/debug extraction, secure boot, signed updates, side channels, key management and secure elements | No lab environment, no fuzzing/emulation, no tamper or countermeasure lessons | Strong concepts, thin practice |

## What is missing, by priority

### P0: credibility and honesty

1. **Human technical review.** All lessons are `reviewStatus: "draft"` (161 when this review was written, 167 after the wireless, EMC, AC, key-management and radio lessons below). The UI labels them, which is honest, but a curriculum with no reviewed lesson cannot be presented as a finished academy. Review the 41 electronics lessons first, then the safety-critical bench lessons, then the security path.
2. **No hardware-security lab.** The path teaches extraction and debug attacks but has no authorised practice environment, no target board definition, no evidence rubric and no authorisation checklist a learner must complete first. The Hardware Hacking Lab page is a preview. Either build a guided lab track (a known-vulnerable development board, a written scope, a reporting template) or state plainly that the path is conceptual and bench work is the learner's own responsibility.
3. **Wireless is absent.** The learner kit now includes a Pico 2 W, which has Wi-Fi and Bluetooth, and the security path discusses connected devices without covering the radio attack surface. Add a wireless course: 2.4 GHz basics, Wi-Fi provisioning, BLE pairing and GATT, replay and downgrade risks, antenna and range realities, and radio regulations. **Partly closed 2027-01-01:** two lessons, `wi-fi-for-embedded-devices` and `bluetooth-low-energy-for-embedded-devices`, now cover association and provisioning, channels and antenna keep-out, power cost, GATT, pairing versus encryption, replay and downgrade, and the FCC Part 15 Subpart C rules. **Partly closed 2027-01-04:** `radio-fundamentals-and-the-2-4-ghz-band` covers frequency and wavelength, antenna size across five bands, decibels and dBm, a link budget worked through to a received power and a free-space range, coexistence and interference in the crowded band, antenna keep-out, and the FCC Part 15.247 and ETSI EN 300 328 limits. Still missing: a hands-on radio lab on the learner's own network.
4. **Key management and secure elements.** The security path says "store the key securely" but never teaches provisioning, key hierarchy, secure elements (for example ATECC608 or a TPM), TrustZone-M, MPU isolation or key rotation and revocation. This is the difference between a checklist and a design. **Closed 2027-01-02:** `key-management-and-secure-elements` in Hardware Cybersecurity covers all of it: why one master key is not enough, a three-level key hierarchy with lifetimes and storage, provisioning routes and the factory trust problem, software versus secure element versus TrustZone-M and MPU, and rotation, revocation and end of life. It teaches the design decisions and the threat each one answers. It does not replace a lab on real silicon, so the lesson stays a draft like the rest.
5. **EMC, EMI and signal integrity.** Not taught in any path. Add conducted and radiated emissions, decoupling and return paths, ground loops, ferrites, cable shielding, slew rate and termination, plus a bench demonstration with a near-field probe. **Partly closed 2027-01-01:** `emc-emi-and-signal-integrity` in Electronics Foundations covers the four coupling paths, return current and loop area, wavelength calculations, decoupling, edge slowing, cable shielding and a near-field probe scan. **Partly closed 2027-01-02:** `ac-fundamentals-sinusoids-rms-phase-and-impedance` covers sinusoids, peak versus RMS, phase, capacitive and inductive reactance, impedance magnitude and angle, and why mains work stays out of scope. **Closed 2026-12-02:** the PCB stackup and controlled-impedance lesson now exists as `content/pcb-design-and-layout/02-the-stackup.ts` and `05-controlled-impedance.ts` in the PCB Design and Layout path (78 Ω / 0.15 mm, 54 Ω / 0.34 mm figures recomputed against Hammerstad-Jensen).
6. **AC fundamentals.** RMS appears only inside a heating example. Add a lesson on sinusoids, RMS versus peak, phase, reactance and impedance, and why mains work is out of scope for this low-voltage academy. **Closed 2027-01-02:** `ac-fundamentals-sinusoids-rms-phase-and-impedance` in Electronics Foundations does all of this, with two worked examples (a 230 V 50 Hz mains waveform, and a series RC impedance) and two textbook references. A physical AC lab is not part of it, so the lesson stays a draft like the rest.

### P1: depth that employers and projects expect

7. **Protocols:** RS-232/RS-485 and Modbus, 1-Wire, I2S, CAN FD and LIN, Ethernet and a TCP/IP overview, bus termination and stub length.
8. **PCB:** stackup and controlled impedance (delivered in the PCB Design and Layout path), differential pairs and length matching, thermal copper, DFM/DFA, panelisation, BOM and sourcing, test fixtures, and an FCC/CE certification overview.
9. **Debugging:** power-rail ripple and load-step measurement, thermal imaging and hot-spot finding, SCPI bench automation with Python, and JTAG boundary scan for interconnect faults.
10. **Security practice:** firmware emulation with QEMU, fuzzing a parser, a Ghidra workflow from string to function, rollback protection, supply-chain and counterfeit parts, tamper detection and potting, side-channel and fault countermeasures, and the standards landscape (IEC 62443, ISO 21434, PSA Certified, Common Criteria).
11. **Embedded C tooling:** CMake, compiler warnings as errors, static analysis and MISRA C, undefined behaviour, C11 atomics and memory barriers, `printf` retargeting, stack and heap sizing, and the bootloader-to-application handoff.
12. **Sensors and actuators:** sensor physics and calibration (thermistor, photodiode, strain gauge, Hall), filtering and oversampling, actuator drive and flyback, battery charging and protection.
13. **Assessment variety:** the schema supports only single-choice, multiple-choice and numeric questions. Add design-review checklists, lab evidence, short written answers with rubrics, and a project acceptance checklist.

### P2: product and learner experience

14. **A capstone path.** A single guided project that combines the seven paths: specify a secure sensor node, draw the schematic, design the PCB, write the firmware, bring up I2C and BLE, debug it, threat-model it and write the disclosure notes. This is the strongest signal that the paths connect.
15. **Content depth normalisation.** Some Electronics Foundations lessons are 8 to 13 blocks while the diode lesson is 43. Set a minimum (for example 14 blocks, three objectives, one worked example, one diagram, four questions) and rewrite the short lessons.
16. **Discovery and retention:** glossary, cross-path search, spaced review of missed questions, and a printable syllabus.
17. **Catalog coverage:** add the sensors and actuators the lessons mention (thermistor, photodiode, servo, relay module, secure element) so the catalog matches the curriculum.
18. **Accessibility:** audit every SVG for a useful accessible name and a text equivalent, and check the 3D models with a keyboard and without WebGL.

## Accuracy notes and risks

- The new threat-modelling lesson closes the gap between the course title "Threat Modelling Hardware" and its lessons. It uses NIST SP 800-154 (initial public draft) and Microsoft's STRIDE reference; both URLs were checked.
- No wrong answer keys or broken worked examples were found in this pass, but this was a coverage review, not a line-by-line numerical audit. The earlier review of the Communication Protocols and Hardware Debugging lessons corrected baud versus bit rate, a 7E1 figure, flash addressing, reserved I2C addresses, RMS heating, analyser depth and OpenOCD caveats.
- Three external links remain unverified by automated checks: two Arm documentation pages return HTTP 403 to scripted requests, and one Open Library page timed out. They are recorded in `plans/STATUS.md`.
- Continuity thresholds and meter behaviour vary by instrument. Lessons say "often around 30 to 50 ohms" rather than presenting one meter's threshold as a standard.
- The catalog relay pin layout follows a common arrangement, not one datasheet. Keep that caveat visible.
- The security path is written for owned or authorised devices only. Any lab work added later must keep the legal and disclosure lessons before the techniques, and must not ship a target that encourages attacking third-party devices.

## Improvement plan

| Step | Work | Acceptance evidence |
|---|---|---|
| 1 | Human review of the 41 Electronics Foundations lessons, starting with bench safety | Reviewer notes per lesson; errors fixed; `reviewStatus` set to `reviewed` only for signed-off lessons |
| 2 | Define and build the authorised hardware-security lab | Scope template, target board, three guided exercises, evidence rubric, disclosure template |
| 3 | Add the wireless course (Wi-Fi and BLE) | Four lessons, one worked example each, primary sources, a lab that stays on the learner's own network. **Three lessons added 2027-01-01 and 2027-01-04; a radio lab is still needed** |
| 4 | Add key management and secure elements | Provisioning, key hierarchy, secure element, TrustZone-M/MPU, rotation and revocation. **Lesson added 2027-01-02** |
| 5 | Add EMC/signal integrity and AC fundamentals | Two electronics lessons plus one PCB stackup/impedance lesson, with bench demonstrations. **EMC and AC lessons added 2027-01-01 and 2027-01-02; the stackup and impedance lesson delivered 2026-12-02 in the PCB Design and Layout path** |
| 6 | Fill the protocol and PCB gaps | RS-485/Modbus, 1-Wire, CAN FD/LIN, DFM/BOM/certification overview |
| 7 | Build the capstone | One end-to-end project with a bill of materials, schematic, firmware, test plan and threat model |
| 8 | Add assessment variety and discovery | Rubric-based lab review, glossary, search, spaced review |

## Progress since the review

On 2027-01-01 three lessons were added, all `reviewStatus: "draft"` and all validated by the content tests:

- `content/electronics-foundations/42-emc-emi-and-signal-integrity.ts` (Electronics Foundations, new course Electromagnetic Compatibility): coupling paths, source and victim, return current and loop area, wavelength and quarter wavelength, decoupling, slew rate, ferrites, cable shields, ground loops, and a near-field probe scan.
- `content/embedded-systems/17-wifi-for-embedded-devices.ts` (Embedded Systems, new course Wireless Connectivity): station mode and provisioning, the join sequence and four-way handshake, channels 1/6/11 and antenna keep-out, power save and a battery-life calculation, and credential handling.
- `content/embedded-systems/18-ble-for-embedded-devices.ts` (same course): advertising and connection intervals, the GATT hierarchy, notifications and indications, pairing methods and bonding, replay and downgrade risks, and the energy cost of a connection interval.

New references were checked over HTTPS: OpenStax University Physics Volume 2 §16.2, Texas Instruments SZZA009, FCC 47 CFR Part 15 Subparts B and C, the ESP-IDF Wi-Fi, Wi-Fi security and BLE guides, the Adafruit BLE introduction, and the RGB Engineering EMI basics video (verified through YouTube's oEmbed endpoint).

On 2027-01-02 a fourth lesson closed the AC half of P0 item 5:

- `content/electronics-foundations/43-ac-fundamentals-sinusoids-rms-phase-and-impedance.ts` (Electronics Foundations, new course AC Circuit Fundamentals): a sine wave from amplitude, frequency and phase, period from frequency, RMS as the heating equivalent, capacitive and inductive reactance, impedance magnitude and phase angle, and a safety boundary that keeps mains work out of the academy. It reuses the existing OpenStax AC references, the SparkFun AC versus DC tutorial and the w2aew RMS video, so no new link was needed.

On 2027-01-02 a fifth lesson closed P0 item 4:

- `content/hardware-cybersecurity/17-key-management-and-secure-elements.ts` (Hardware Cybersecurity, module `trust-and-updates` of course `secure-design-and-advanced-attacks`): the lifecycle of a key from provisioning to retirement, a three-level key hierarchy with lifetimes and storage locations, a fleet key-count worked example, the factory provisioning trust problem, software versus secure-element versus TrustZone-M and MPU storage, and rotation, revocation and end-of-life planning. It reuses three references already cited in the security path, so no new link was needed, and has four checkpoint questions.

On 2027-01-04 a sixth lesson covered the fundamentals half of P0 item 3:

- `content/embedded-systems/19-radio-fundamentals-and-the-2-4-ghz-band.ts` (Embedded Systems, new module Radio fundamentals in the Wireless Connectivity course): frequency and wavelength with the 12.5 cm figure for 2.4 GHz, a comparison of antenna sizes across five bands, decibels and dBm, a link budget worked through to a received power, a 47 dB margin and a free-space range, interference and coexistence in the crowded band, antenna keep-out, and the FCC and ETSI power limits. It cites the OpenStax plane-waves chapter, reuses the FCC Part 15 reference and the two board datasheets, and has four checkpoint questions.

On 2026-12-02 three further paths were added and their 50 lessons flipped to `reviewStatus: "reviewed"` (the only reviewed lessons in the corpus):

- `content/electronics-simulation/*` (Electronics Simulation, 16 lessons, 96 key terms): what a simulation is for, the SPICE family, device models, convergence, AC analysis, tolerance corners and Monte Carlo, thermal models, signal integrity on the board, simulation as a test, and where simulation stops and the bench starts.
- `content/hardware-hacking-lab/*` (Hardware Hacking Lab, 16 lessons, 96 key terms): lawful scope and consent, board survey, debug-port and flash extraction, glitching, side channels, patching, reporting and hardening.
- `content/pcb-design-and-layout/*` (PCB Design and Layout, 18 lessons, 108 key terms): stackup and controlled impedance (78 Ω / 0.15 mm, 54 Ω / 0.34 mm recomputed against Hammerstad-Jensen), return paths, traces and current, high-speed routing, placement, power distribution, vias, DFM, EMC-aware layout, thermal design, testability and fab handoff.

Counts are now 48 courses, 66 modules, 217 lessons, 754 checkpoint questions and 1,330 key terms.

Not closed by these passes: the hands-on radio lab, sensors (P1) and human review. The PCB stackup and impedance lesson is now delivered in the PCB Design and Layout path.

## Documentation corrected in this pass

- `README.md` said two paths with 80 lessons and 33 catalog entries. It now states seven paths, 161 lessons, 33 courses, 49 modules, 630 questions and 32 catalog entries.
- `docs/CURRICULUM.md` listed six paths and omitted Hardware Debugging. It now lists all seven, separates implemented features from planned ones, and points here.
- `plans/STATUS.md` is updated locally with this review and the new counts. It is excluded from Git by the repository's ignore rules.

## Immediate next action

Get a human reviewer onto the electronics foundations and the bench-safety lessons. Until that happens, the honest label is "complete draft curriculum", not "reviewed academy".
