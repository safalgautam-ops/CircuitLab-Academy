import type { CurriculumContent } from "../src/domain/learning/content-schema";
import { voltageCurrentResistance } from "./electronics-foundations/01-voltage-current-resistance";
import { resistanceAndResistivity } from "./electronics-foundations/02-resistance-and-resistivity";
import { ohmsLaw } from "./electronics-foundations/03-ohms-law";
import { electricalPowerAndEnergy } from "./electronics-foundations/04-electrical-power-and-energy";
import { kirchhoffsLaws } from "./electronics-foundations/05-kirchhoffs-laws";
import { seriesAndParallelResistors } from "./electronics-foundations/06-series-and-parallel-resistors";
import { voltageAndCurrentDividers } from "./electronics-foundations/07-voltage-and-current-dividers";
import { capacitorsAndRcCircuits } from "./electronics-foundations/08-capacitors-and-rc-circuits";
import { digitalSignalsAndTiming } from "./electronics-foundations/09-digital-signals-and-timing";
import { pnJunctionAndDiodes } from "./electronics-foundations/10-pn-junction-and-diodes";
import { diodesInPractice } from "./electronics-foundations/11-diodes-in-practice";
import { bjtAsASwitch } from "./electronics-foundations/12-bjt-as-a-switch";
import { howAMosfetWorks } from "./electronics-foundations/13-how-a-mosfet-works";
import { mosfetSwitchingAndLevelShifting } from "./electronics-foundations/14-mosfet-switching-and-level-shifting";
import { binaryAndHex } from "./electronics-foundations/15-binary-and-hex";
import { logicGates } from "./electronics-foundations/16-logic-gates";
import { booleanAlgebra } from "./electronics-foundations/17-boolean-algebra";
import { cmosLogicAndLogicLevels } from "./electronics-foundations/18-cmos-logic-and-logic-levels";
import { decodersAndMultiplexers } from "./electronics-foundations/19-decoders-and-multiplexers";
import { latchesAndFlipFlops } from "./electronics-foundations/20-latches-and-flip-flops";
import { registersShiftRegistersAndCounters } from "./electronics-foundations/21-registers-shift-registers-and-counters";
import { multimetersAndMeasurement } from "./electronics-foundations/22-multimeters-and-measurement";
import { breadboardsAndPrototyping } from "./electronics-foundations/23-breadboards-and-prototyping";
import { magneticFieldsAndInduction } from "./electronics-foundations/24-magnetic-fields-and-induction";
import { inductors } from "./electronics-foundations/25-inductors";
import { rlCircuits } from "./electronics-foundations/26-rl-circuits";
import { rlcCircuitsAndResonance } from "./electronics-foundations/27-rlc-circuits-and-resonance";
import { batteriesAndPowerSources } from "./electronics-foundations/28-batteries-and-power-sources";
import { linearRegulatorsAndLdos } from "./electronics-foundations/29-linear-regulators-and-ldos";
import { switchingRegulators } from "./electronics-foundations/30-switching-regulators";
import { powerManagement } from "./electronics-foundations/31-power-management";
import { analogSignals } from "./electronics-foundations/32-analog-signals";
import { opAmps } from "./electronics-foundations/33-op-amps";
import { comparators } from "./electronics-foundations/34-comparators";
import { filters } from "./electronics-foundations/35-filters";
import { adcAndDac } from "./electronics-foundations/36-adc-and-dac";
import { benchPowerSupplies } from "./electronics-foundations/37-bench-power-supplies";
import { solderingAndDesoldering } from "./electronics-foundations/38-soldering-and-desoldering";
import { esdProtection } from "./electronics-foundations/39-esd-protection";
import { troubleshooting } from "./electronics-foundations/40-troubleshooting";
import { readingDatasheets } from "./electronics-foundations/41-reading-datasheets";
import { emcEmiAndSignalIntegrity } from "./electronics-foundations/42-emc-emi-and-signal-integrity";
import { acFundamentals } from "./electronics-foundations/43-ac-fundamentals-sinusoids-rms-phase-and-impedance";
// Path 01: Embedded C Programming
import { whyCForEmbedded } from "./embedded-c/01-why-c-for-embedded";
import { theBuildProcess } from "./embedded-c/02-the-build-process";
import { programStructureAndStorage } from "./embedded-c/03-program-structure-and-storage";
import { fixedWidthIntegerTypes } from "./embedded-c/04-fixed-width-integer-types";
import { operatorsAndIntegerPromotion } from "./embedded-c/05-operators-and-integer-promotion";
import { controlFlowInEmbeddedC } from "./embedded-c/06-control-flow-in-embedded-c";
import { toolchainOnArchLinux } from "./embedded-c/07-toolchain-on-arch-linux";
import { makeAndReproducibleBuilds } from "./embedded-c/08-make-and-reproducible-builds";
import { memoryMapOfACProgram } from "./embedded-c/09-memory-map-of-a-c-program";
import { theStackAndFunctionCalls } from "./embedded-c/10-the-stack-and-function-calls";
import { heapAndDynamicMemory } from "./embedded-c/11-heap-and-dynamic-memory";
import { pointersAndAddresses } from "./embedded-c/12-pointers-and-addresses";
import { pointerArithmeticAndArrays } from "./embedded-c/13-pointer-arithmetic-and-arrays";
import { stringsAndBuffers } from "./embedded-c/14-strings-and-buffers";
import { constAndFunctionPointers } from "./embedded-c/15-const-and-function-pointers";
import { structsAndMemoryLayout } from "./embedded-c/16-structs-and-memory-layout";
import { unionsEndiannessAndSerialisation } from "./embedded-c/17-unions-endianness-and-serialisation";
import { memoryBugsWithSanitizersLab } from "./embedded-c/18-memory-bugs-with-sanitizers-lab";
import { bitwiseOperators } from "./embedded-c/19-bitwise-operators";
import { masksAndReadModifyWrite } from "./embedded-c/20-masks-and-read-modify-write";
import { registerMapsAndBitFields } from "./embedded-c/21-register-maps-and-bit-fields";
import { memoryMappedIoAndVolatile } from "./embedded-c/22-memory-mapped-io-and-volatile";
import { rp2350GpioRegisters } from "./embedded-c/23-rp2350-gpio-registers";
import { blinkWithRegistersLab } from "./embedded-c/24-blink-with-registers-lab";
import { linkerScriptsAndMemoryRegions } from "./embedded-c/25-linker-scripts-and-memory-regions";
import { startupCodeAndVectorTable } from "./embedded-c/26-startup-code-and-the-vector-table";
import { bareMetalBlinkLab } from "./embedded-c/27-bare-metal-blink-lab";
import { exceptionsAndInterrupts } from "./embedded-c/28-exceptions-and-interrupts";
import { sharedDataAndRaceConditions } from "./embedded-c/29-shared-data-and-race-conditions";
import { buttonInterruptLab } from "./embedded-c/30-button-interrupt-lab";
import { hardwareTimersAndAlarms } from "./embedded-c/31-hardware-timers-and-alarms";
import { pwmOnTheRp2350 } from "./embedded-c/32-pwm-on-the-rp2350";
import { adcLightSensorLab } from "./embedded-c/33-adc-light-sensor-lab";
import { dmaFundamentals } from "./embedded-c/34-dma-fundamentals";
import { adcDmaCaptureLab } from "./embedded-c/35-adc-dma-capture-lab";
import { watchdogRecoveryLab } from "./embedded-c/36-watchdog-recovery-lab";
import { superLoopToScheduler } from "./embedded-c/37-super-loop-to-scheduler";
import { rtosTasksAndSynchronisation } from "./embedded-c/38-rtos-tasks-and-synchronisation";
import { freertosOnThePicoLab } from "./embedded-c/39-freertos-on-the-pico-lab";
import { insideAMicrocontroller } from "./embedded-systems/01-inside-a-microcontroller";
import { rp2350AndEsp32s3Compared } from "./embedded-systems/02-rp2350-and-esp32-s3-compared";
import { datasheetReadingLab } from "./embedded-systems/03-datasheet-reading-lab";
import { clockSourcesAndPlls } from "./embedded-systems/04-clock-sources-and-plls";
import { resetSourcesAndBrownOut } from "./embedded-systems/05-reset-sources-and-brown-out";
import { clockAndResetLab } from "./embedded-systems/06-clock-and-reset-lab";
import { gpioElectricalLimits } from "./embedded-systems/07-gpio-electrical-limits-and-drive-strength";
import { levelShifting } from "./embedded-systems/08-level-shifting-between-3v3-and-5v";
import { drivingLoads } from "./embedded-systems/09-driving-leds-relays-and-motors";
import { analogInputs } from "./embedded-systems/10-analog-inputs-dividers-filters-and-adc-impedance";
import { boardPowerSupplies } from "./embedded-systems/11-power-supplies-and-regulators-on-a-board";
import { sleepModes } from "./embedded-systems/12-sleep-modes-and-event-driven-firmware";
import { currentMeasurementLab } from "./embedded-systems/13-measuring-current-and-battery-life-lab";
import { bootSequence } from "./embedded-systems/14-boot-sequence-and-bootloaders";
import { firmwareUpdates } from "./embedded-systems/15-firmware-updates-and-ab-partitions";
import { flashStorageLab } from "./embedded-systems/16-flash-storage-wear-and-settings-lab";
import { wiFiForEmbeddedDevices } from "./embedded-systems/17-wifi-for-embedded-devices";
import { bleForEmbeddedDevices } from "./embedded-systems/18-ble-for-embedded-devices";
import { radioFundamentalsAndThe24GhzBand } from "./embedded-systems/19-radio-fundamentals-and-the-2-4-ghz-band";
// Path: Communication Protocols
import { synchronousAndAsynchronousLinks } from "./communication-protocols/01-synchronous-and-asynchronous-links";
import { baudRateAndFraming } from "./communication-protocols/02-baud-rate-and-framing";
import { logicLevelsAndSharedGround } from "./communication-protocols/03-logic-levels-and-shared-ground";
import { readingTimingDiagrams } from "./communication-protocols/04-reading-timing-diagrams";
import { uartFrameFormatAndSettings } from "./communication-protocols/05-uart-frame-format-and-settings";
import { usbToTtlAdapters } from "./communication-protocols/06-usb-to-ttl-adapters";
import { findingASerialConsole } from "./communication-protocols/07-finding-a-serial-console";
import { capturingUartWithALogicAnalyser } from "./communication-protocols/08-capturing-uart-with-a-logic-analyser";
import { spiBasicsAndClockModes } from "./communication-protocols/09-spi-basics-and-clock-modes";
import { readingAnSpiFlashChip } from "./communication-protocols/10-reading-an-spi-flash-chip";
import { i2cAddressingAndPullUps } from "./communication-protocols/11-i2c-addressing-and-pull-ups";
import { talkingToAnI2cSensor } from "./communication-protocols/12-talking-to-an-i2c-sensor";
import { jtagChainAndTapStates } from "./communication-protocols/13-jtag-chain-and-tap-states";
import { swdOnArmCortexM } from "./communication-protocols/14-swd-on-arm-cortex-m";
import { usbDeviceBasics } from "./communication-protocols/15-usb-device-basics";
import { canBusFramesAndArbitration } from "./communication-protocols/16-can-bus-frames-and-arbitration";
// Path: Hardware Debugging and Instrumentation
import { benchSuppliesAndCurrentLimits } from "./hardware-debugging/01-bench-supplies-and-current-limits";
import { esdSafeHandlingOnTheBench } from "./hardware-debugging/02-esd-safe-handling-on-the-bench";
import { probingSafely } from "./hardware-debugging/03-probing-safely";
import { keepingALabNotebook } from "./hardware-debugging/04-keeping-a-lab-notebook";
import { oscilloscopeControlsAndTriggering } from "./hardware-debugging/05-oscilloscope-controls-and-triggering";
import { probeCompensationAndGrounding } from "./hardware-debugging/06-probe-compensation-and-grounding";
import { measuringAmplitudeTimeAndFrequency } from "./hardware-debugging/07-measuring-amplitude-time-and-frequency";
import { spottingNoiseAndRinging } from "./hardware-debugging/08-spotting-noise-and-ringing";
import { logicAnalyserBasics } from "./hardware-debugging/09-logic-analyser-basics";
import { protocolDecodersInPractice } from "./hardware-debugging/10-protocol-decoders-in-practice";
import { patternAndStateTriggers } from "./hardware-debugging/11-pattern-and-state-triggers";
import { capturingAndAnnotatingEvidence } from "./hardware-debugging/12-capturing-and-annotating-evidence";
import { swdAndJtagProbes } from "./hardware-debugging/13-swd-and-jtag-probes";
import { breakpointsSteppingAndMemoryViews } from "./hardware-debugging/14-breakpoints-stepping-and-memory-views";
import { openocdAndGdbBasics } from "./hardware-debugging/15-openocd-and-gdb-basics";
import { aMethodForFindingFaults } from "./hardware-debugging/16-a-method-for-finding-faults";
// Path: PCB Design and Hardware Reverse Engineering
import { pcbLayersTracesAndVias } from "./hardware-reverse-engineering/01-pcb-layers-traces-and-vias";
import { silkscreenReferenceDesignatorsAndTestPoints } from "./hardware-reverse-engineering/02-silkscreen-reference-designators-and-test-points";
import { throughHoleAndSmdPackages } from "./hardware-reverse-engineering/03-through-hole-and-smd-packages";
import { photographingAndDocumentingABoard } from "./hardware-reverse-engineering/04-photographing-and-documenting-a-board";
import { icMarkingsAndPackageCodes } from "./hardware-reverse-engineering/05-ic-markings-and-package-codes";
import { findingTheRightDatasheet } from "./hardware-reverse-engineering/06-finding-the-right-datasheet";
import { passiveComponentCodes } from "./hardware-reverse-engineering/07-passive-component-codes";
import { recognisingRegulatorsFlashAndMicrocontrollers } from "./hardware-reverse-engineering/08-recognising-regulators-flash-and-microcontrollers";
import { continuityTracingWithAMultimeter } from "./hardware-reverse-engineering/09-continuity-tracing-with-a-multimeter";
import { redrawingASchematicFromABoard } from "./hardware-reverse-engineering/10-redrawing-a-schematic-from-a-board";
import { findingPowerRailsAndGround } from "./hardware-reverse-engineering/11-finding-power-rails-and-ground";
import { locatingDebugHeadersAndUnpopulatedPads } from "./hardware-reverse-engineering/12-locating-debug-headers-and-unpopulated-pads";
import { schematicCaptureInKicad } from "./hardware-reverse-engineering/13-schematic-capture-in-kicad";
import { footprintsAndDesignRules } from "./hardware-reverse-engineering/14-footprints-and-design-rules";
import { routingGroundPlanesAndDecoupling } from "./hardware-reverse-engineering/15-routing-ground-planes-and-decoupling";
import { orderingAndAssemblingASimplePcb } from "./hardware-reverse-engineering/16-ordering-and-assembling-a-simple-pcb";
// Path: Hardware Cybersecurity
import { attackSurfacesOfAnEmbeddedDevice } from "./hardware-cybersecurity/01-attack-surfaces-of-an-embedded-device";
import { assetsAttackersAndAccessLevels } from "./hardware-cybersecurity/02-assets-attackers-and-access-levels";
import { threatModellingAnEmbeddedDevice } from "./hardware-cybersecurity/02a-threat-modelling-an-embedded-device";
import { responsibleDisclosureAndLegalScope } from "./hardware-cybersecurity/03-responsible-disclosure-and-legal-scope";
import { workingOnlyOnDevicesYouOwn } from "./hardware-cybersecurity/04-working-only-on-devices-you-own";
import { dumpingSpiFlash } from "./hardware-cybersecurity/05-dumping-spi-flash";
import { readingFirmwareOverDebug } from "./hardware-cybersecurity/06-reading-firmware-over-debug";
import { unpackingFirmwareImages } from "./hardware-cybersecurity/07-unpacking-firmware-images";
import { findingSecretsInFirmware } from "./hardware-cybersecurity/08-finding-secrets-in-firmware";
import { exposedUartConsoles } from "./hardware-cybersecurity/09-exposed-uart-consoles";
import { jtagSwdAndReadoutProtection } from "./hardware-cybersecurity/10-jtag-swd-and-readout-protection";
import { bootloaderWeaknesses } from "./hardware-cybersecurity/11-bootloader-weaknesses";
import { defendingDebugInterfaces } from "./hardware-cybersecurity/12-defending-debug-interfaces";
import { secureBootAndChainsOfTrust } from "./hardware-cybersecurity/13-secure-boot-and-chains-of-trust";
import { signedAndEncryptedUpdates } from "./hardware-cybersecurity/14-signed-and-encrypted-updates";
import { sideChannelAttacksInConcept } from "./hardware-cybersecurity/15-side-channel-attacks-in-concept";
import { faultInjectionInConcept } from "./hardware-cybersecurity/16-fault-injection-in-concept";
import { keyManagementAndSecureElements } from "./hardware-cybersecurity/17-key-management-and-secure-elements";
// Path: Electronics Simulation
import { whatASimulationIsFor } from "./electronics-simulation/01-what-a-simulation-is-for";
import { theSpiceFamilyAndItsAnalyses } from "./electronics-simulation/02-the-spice-family-and-its-analyses";
import { deviceModelsAndWhereTheyComeFrom } from "./electronics-simulation/03-device-models-and-where-they-come-from";
import { sourcesAndStimuli } from "./electronics-simulation/04-sources-and-stimuli";
import { timeStepAndInitialConditions } from "./electronics-simulation/05-time-step-and-initial-conditions";
import { convergenceAndWhyARunStops } from "./electronics-simulation/06-convergence-and-why-a-run-stops";
import { acAnalysisAndTheFrequencyDomain } from "./electronics-simulation/07-ac-analysis-and-the-frequency-domain";
import { measuringASimulation } from "./electronics-simulation/08-measuring-a-simulation";
import { digitalAndMixedSignalSimulation } from "./electronics-simulation/09-digital-and-mixed-signal-simulation";
import { simulatingFirmwareAndMicrocontrollers } from "./electronics-simulation/10-simulating-firmware-and-microcontrollers";
import { whenTheModelMisleadsYou } from "./electronics-simulation/11-when-the-model-misleads-you";
import { toleranceCornersAndMonteCarlo } from "./electronics-simulation/12-tolerance-corners-and-monte-carlo";
import { powerHeatAndThermalModels } from "./electronics-simulation/13-power-heat-and-thermal-models";
import { signalIntegrityOnTheBoard } from "./electronics-simulation/14-signal-integrity-on-the-board";
import { runningASimulationAsATest } from "./electronics-simulation/15-running-a-simulation-as-a-test";
import { whereSimulationStopsAndTheBenchStarts } from "./electronics-simulation/16-where-simulation-stops-and-the-bench-starts";
// Path: Hardware Hacking Lab
import { rulesScopeAndConsent } from "./hardware-hacking-lab/01-rules-scope-and-consent";
import { teardownAndBoardSurvey } from "./hardware-hacking-lab/02-teardown-and-board-survey";
import { findingTheDebugPort } from "./hardware-hacking-lab/03-finding-the-debug-port";
import { dumpingTheSpiFlash } from "./hardware-hacking-lab/04-dumping-the-spi-flash";
import { readingAFirmwareImage } from "./hardware-hacking-lab/05-reading-a-firmware-image";
import { attachingAnSwdProbe } from "./hardware-hacking-lab/06-attaching-an-swd-probe";
import { faultInjection } from "./hardware-hacking-lab/07-fault-injection";
import { sideChannels } from "./hardware-hacking-lab/08-side-channels";
import { bootloaderAndConsoleAbuse } from "./hardware-hacking-lab/09-bootloader-and-console-abuse";
import { busSniffingAndReplay } from "./hardware-hacking-lab/10-bus-sniffing-and-replay";
import { makingAGlitchRepeatable } from "./hardware-hacking-lab/11-making-a-glitch-repeatable";
import { patchingAndReflashing } from "./hardware-hacking-lab/12-patching-and-reflashing";
import { physicalAttacks } from "./hardware-hacking-lab/13-physical-attacks";
import { radioTargets } from "./hardware-hacking-lab/14-radio-targets";
import { writingItUp } from "./hardware-hacking-lab/15-writing-it-up";
import { ethicsLawAndHardening } from "./hardware-hacking-lab/16-ethics-law-and-hardening";
// Path: PCB Design and Layout
import { fromCircuitToBoard } from "./pcb-design-and-layout/01-from-circuit-to-board";
import { theStackup } from "./pcb-design-and-layout/02-the-stackup";
import { returnPaths } from "./pcb-design-and-layout/03-return-paths";
import { tracesAndCurrent } from "./pcb-design-and-layout/04-traces-and-current";
import { controlledImpedance } from "./pcb-design-and-layout/05-controlled-impedance";
import { highSpeedRouting } from "./pcb-design-and-layout/06-high-speed-routing";
import { placement } from "./pcb-design-and-layout/07-placement";
import { powerDistribution } from "./pcb-design-and-layout/08-power-distribution";
import { vias } from "./pcb-design-and-layout/09-vias";
import { maskSilkAndFinish } from "./pcb-design-and-layout/10-mask-silk-and-finish";
import { packagesThatFightBack } from "./pcb-design-and-layout/11-packages-that-fight-back";
import { designRulesAndDfm } from "./pcb-design-and-layout/12-design-rules-and-dfm";
import { emcAwareLayout } from "./pcb-design-and-layout/13-emc-aware-layout";
import { thermalDesign } from "./pcb-design-and-layout/14-thermal-design";
import { testability } from "./pcb-design-and-layout/15-testability";
import { whatTheFabNeeds } from "./pcb-design-and-layout/16-what-the-fab-needs";
import { assembly } from "./pcb-design-and-layout/17-assembly";
import { reviewBeforeYouOrder } from "./pcb-design-and-layout/18-review-before-you-order";

/**
 * Authored curriculum. Validated with `curriculumSchema` and
 * `findCurriculumProblems` before seeding (`bun run db:seed`).
 *
 * Lessons stay `reviewStatus: "draft"` until a technical review confirms
 * their accuracy. Lesson text uses plain prose and no em dashes (enforced by
 * the content tests).
 */
export const curriculum: CurriculumContent = {
  schemaVersion: 1,
  paths: [
    {
      slug: "electronics-foundations",
      title: "Electronics Foundations",
      summary: "From Ohm's law to transistors, logic, power, analog circuits and bench skills: the electronics you need before working on real hardware.",
      status: "available",
      courses: [
        {
          slug: "dc-circuit-fundamentals",
          title: "DC Circuit Fundamentals",
          summary: "Understand, derive and calculate the behaviour of direct-current resistor circuits.",
          modules: [
            {
              slug: "electrical-quantities",
              title: "Electrical quantities",
              lessons: [
                voltageCurrentResistance,
                resistanceAndResistivity,
                ohmsLaw,
                electricalPowerAndEnergy,
                multimetersAndMeasurement,
                breadboardsAndPrototyping,
              ],
            },
            {
              slug: "resistor-networks",
              title: "Circuit laws and networks",
              lessons: [kirchhoffsLaws, seriesAndParallelResistors, voltageAndCurrentDividers],
            },
          ],
        },
        {
          slug: "capacitors-and-signals",
          title: "Capacitors and Signals",
          summary: "Capacitors, RC timing, decoupling and the timing vocabulary for reading real signals.",
          modules: [
            { slug: "capacitors-and-timing", title: "Capacitors and timing", lessons: [capacitorsAndRcCircuits, digitalSignalsAndTiming] },
          ],
        },
        {
          slug: "semiconductors-and-diodes",
          title: "Semiconductors and Diodes",
          summary: "How semiconductors work and the diode circuits that protect and steer current on real boards.",
          modules: [
            { slug: "diodes", title: "Diodes", lessons: [pnJunctionAndDiodes, diodesInPractice] },
          ],
        },
        {
          slug: "transistors-as-switches",
          title: "Transistors as Switches",
          summary: "BJTs and MOSFETs as the switches and level shifters you find on every digital board.",
          modules: [
            { slug: "transistors", title: "Transistors", lessons: [bjtAsASwitch, howAMosfetWorks, mosfetSwitchingAndLevelShifting] },
          ],
        },
        {
          slug: "digital-logic",
          title: "Digital Logic",
          summary: "Binary and hex, gates, CMOS logic levels, and the latches, flip-flops and registers that store state.",
          modules: [
            { slug: "numbers-and-gates", title: "Numbers, gates and logic levels", lessons: [binaryAndHex, logicGates, booleanAlgebra, cmosLogicAndLogicLevels] },
            { slug: "building-blocks", title: "Combinational and sequential building blocks", lessons: [decodersAndMultiplexers, latchesAndFlipFlops, registersShiftRegistersAndCounters] },
          ],
        },
        {
          slug: "inductors-and-magnetic-circuits",
          title: "Inductors and Magnetic Circuits",
          summary: "Magnetic fields, induction, inductors, RL timing and RLC resonance.",
          modules: [
            { slug: "magnetism-and-inductance", title: "Magnetism and inductance", lessons: [magneticFieldsAndInduction, inductors, rlCircuits, rlcCircuitsAndResonance] },
          ],
        },
        {
          slug: "power-electronics",
          title: "Power Electronics",
          summary: "Batteries, linear and switching regulators, and how devices manage their power.",
          modules: [
            { slug: "power", title: "Power sources and regulation", lessons: [batteriesAndPowerSources, linearRegulatorsAndLdos, switchingRegulators, powerManagement] },
          ],
        },
        {
          slug: "analog-electronics",
          title: "Analog Electronics",
          summary: "Analog signals, op-amps, comparators, filters and data converters.",
          modules: [
            { slug: "analog", title: "Analog circuits", lessons: [analogSignals, opAmps, comparators, filters, adcAndDac] },
          ],
        },
        {
          slug: "practical-electronics",
          title: "Practical Electronics and Measurement",
          summary: "Bench supplies, soldering, ESD safety, troubleshooting and reading datasheets.",
          modules: [
            { slug: "bench-skills", title: "Bench skills", lessons: [benchPowerSupplies, solderingAndDesoldering, esdProtection, troubleshooting, readingDatasheets] },
          ],
        },
        {
          slug: "ac-circuit-fundamentals",
          title: "AC Circuit Fundamentals",
          summary: "Sinusoids, RMS, phase, reactance and impedance: how circuits behave once current changes with time, and where the safe boundary of low-voltage work sits.",
          modules: [
            { slug: "sinusoids-and-impedance", title: "Sinusoids and impedance", lessons: [acFundamentals] },
          ],
        },
        {
          slug: "electromagnetic-compatibility",
          title: "Electromagnetic Compatibility",
          summary: "How noise couples into and out of a circuit, why the return path decides whether a board is quiet, and the layout habits that keep a design working in the real world.",
          modules: [
            { slug: "emi-and-signal-integrity", title: "EMI and signal integrity", lessons: [emcEmiAndSignalIntegrity] },
          ],
        },
      ],
    },
    {
      slug: "embedded-c-programming",
      title: "Embedded C Programming",
      summary: "C for microcontrollers: the toolchain, data types, memory, pointers, bit manipulation, registers and peripherals. Builds on Electronics Foundations.",
      status: "available",
      courses: [
        {
          slug: "c-for-embedded-development",
          title: "C Programming for Embedded Development",
          summary: "The foundations of C as used on microcontrollers: why C, how a build works, program structure, integer types, conversions, control flow, and a working Linux toolchain.",
          modules: [
            {
              slug: "source-to-program",
              title: "From source code to a running program",
              lessons: [whyCForEmbedded, theBuildProcess, programStructureAndStorage],
            },
            {
              slug: "data-types-and-operations",
              title: "Data, types and operations",
              lessons: [fixedWidthIntegerTypes, operatorsAndIntegerPromotion, controlFlowInEmbeddedC],
            },
            {
              slug: "building-on-linux",
              title: "Building and running C on Linux",
              lessons: [toolchainOnArchLinux, makeAndReproducibleBuilds],
            },
          ],
        },
        {
          slug: "memory-pointers-and-low-level",
          title: "Memory, Pointers and Low-Level Programming",
          summary: "How a C program uses flash and RAM, how the stack and heap work, and how pointers, arrays, strings and structs map onto real memory.",
          modules: [
            {
              slug: "memory-layout",
              title: "Memory layout",
              lessons: [memoryMapOfACProgram, theStackAndFunctionCalls, heapAndDynamicMemory],
            },
            {
              slug: "pointers",
              title: "Pointers",
              lessons: [pointersAndAddresses, pointerArithmeticAndArrays, stringsAndBuffers, constAndFunctionPointers],
            },
            {
              slug: "data-layout",
              title: "Data layout and memory safety",
              lessons: [structsAndMemoryLayout, unionsEndiannessAndSerialisation, memoryBugsWithSanitizersLab],
            },
          ],
        },
        {
          slug: "embedded-c-and-registers",
          title: "Embedded C and Hardware Register Programming",
          summary: "Bitwise operations, register maps, memory-mapped I/O and volatile, driving RP2350 GPIO directly, and the linker script and startup code that run before main().",
          modules: [
            {
              slug: "bits-and-registers",
              title: "Bits, masks and register maps",
              lessons: [bitwiseOperators, masksAndReadModifyWrite, registerMapsAndBitFields],
            },
            {
              slug: "memory-mapped-hardware",
              title: "Memory-mapped I/O and RP2350 GPIO",
              lessons: [memoryMappedIoAndVolatile, rp2350GpioRegisters, blinkWithRegistersLab],
            },
            {
              slug: "from-reset-to-main",
              title: "From reset to main(): linker scripts and startup code",
              lessons: [linkerScriptsAndMemoryRegions, startupCodeAndVectorTable, bareMetalBlinkLab],
            },
          ],
        },
        {
          slug: "advanced-embedded-c-and-real-time",
          title: "Advanced Embedded C and Real-Time Programming",
          summary: "Interrupts and shared data, hardware timers, PWM and the ADC driven from C, DMA and the watchdog, and the ideas behind a real-time operating system.",
          modules: [
            {
              slug: "interrupts-and-shared-data",
              title: "Interrupts and shared data",
              lessons: [exceptionsAndInterrupts, sharedDataAndRaceConditions, buttonInterruptLab],
            },
            {
              slug: "timers-pwm-and-adc",
              title: "Timers, PWM and the ADC",
              lessons: [hardwareTimersAndAlarms, pwmOnTheRp2350, adcLightSensorLab],
            },
            {
              slug: "dma-and-watchdog",
              title: "DMA and the watchdog",
              lessons: [dmaFundamentals, adcDmaCaptureLab, watchdogRecoveryLab],
            },
            {
              slug: "rtos-fundamentals",
              title: "RTOS fundamentals",
              lessons: [superLoopToScheduler, rtosTasksAndSynchronisation, freertosOnThePicoLab],
            },
          ],
        },
      ],
    },
    {
      slug: "embedded-systems",
      title: "Embedded Systems",
      summary: "The microcontroller as a system: architecture, clocks and resets, GPIO electrical limits, level shifting and driving real loads, analog inputs, power and sleep, and bootloaders, firmware updates and flash storage.",
      status: "available",
      courses: [
        {
          slug: "inside-a-microcontroller",
          title: "Inside a Microcontroller",
          summary: "The blocks a microcontroller is built from, the RP2350 and ESP32-S3 compared from their datasheets, reading microcontroller datasheets, and the clocks and resets underneath everything.",
          modules: [
            {
              slug: "anatomy-of-a-microcontroller",
              title: "Anatomy of a microcontroller",
              lessons: [insideAMicrocontroller, rp2350AndEsp32s3Compared, datasheetReadingLab],
            },
            {
              slug: "clocks-and-reset",
              title: "Clocks and reset",
              lessons: [clockSourcesAndPlls, resetSourcesAndBrownOut, clockAndResetLab],
            },
          ],
        },
        {
          slug: "digital-and-analog-io",
          title: "Digital and Analog I/O in Practice",
          summary: "What a GPIO can and cannot do, how to connect 3.3 V and 5 V parts safely, how to drive LEDs, relays and motors through transistors, and how to bring a real analog signal into the ADC.",
          modules: [
            {
              slug: "digital-outputs-and-limits",
              title: "Digital outputs and their limits",
              lessons: [gpioElectricalLimits, levelShifting],
            },
            {
              slug: "driving-loads-and-sensing",
              title: "Driving loads and sensing analog signals",
              lessons: [drivingLoads, analogInputs],
            },
          ],
        },
        {
          slug: "power-and-low-power-design",
          title: "Power and Low-Power Design",
          summary: "Where a board's rails come from, how linear and switching regulators differ, how sleep modes work, and how to measure current and estimate battery life honestly.",
          modules: [
            {
              slug: "powering-the-board",
              title: "Powering the board and sleeping",
              lessons: [boardPowerSupplies, sleepModes],
            },
            {
              slug: "measuring-power",
              title: "Measuring power",
              lessons: [currentMeasurementLab],
            },
          ],
        },
        {
          slug: "boot-updates-and-storage",
          title: "Boot, Updates and Storage",
          summary: "The code that runs before main(), how boards are recovered, how to ship a firmware update that survives power loss, and how to store settings in flash without wearing it out.",
          modules: [
            {
              slug: "from-reset-to-application",
              title: "From reset to application",
              lessons: [bootSequence, flashStorageLab, firmwareUpdates],
            },
          ],
        },
        {
          slug: "wireless-connectivity",
          title: "Wireless Connectivity",
          summary: "The radio layer of a connected device: wavelength, decibels and link budgets in the 2.4 GHz band, joining a Wi-Fi network, exchanging data over Bluetooth Low Energy, and designing around their power and security behaviour.",
          modules: [
            {
              slug: "radio-fundamentals",
              title: "Radio fundamentals",
              lessons: [radioFundamentalsAndThe24GhzBand],
            },
            {
              slug: "wi-fi-and-ble",
              title: "Wi-Fi and Bluetooth Low Energy",
              lessons: [wiFiForEmbeddedDevices, bleForEmbeddedDevices],
            },
          ],
        },
      ],
    },
    {
      slug: "communication-protocols",
      title: "Communication Protocols",
      summary: "Serial links from the wire up: baud rates and framing, UART consoles, SPI and I2C devices, and the debug and system buses JTAG, SWD, USB and CAN.",
      status: "available",
      courses: [
        {
          slug: "serial-communication-basics",
          title: "Serial Communication Basics",
          summary: "What a serial link is, how baud rate and framing set its timing, why logic levels and ground decide whether it works, and how to read a datasheet timing diagram.",
          modules: [
            {
              slug: "serial-links-and-timing",
              title: "Serial links and timing",
              lessons: [
                synchronousAndAsynchronousLinks,
                baudRateAndFraming,
                logicLevelsAndSharedGround,
                readingTimingDiagrams,
              ],
            },
          ],
        },
        {
          slug: "uart-in-practice",
          title: "UART in Practice",
          summary: "Frames and settings, USB-to-TTL adapters, finding a board's debug console, and capturing and decoding UART traffic.",
          modules: [
            {
              slug: "uart-links",
              title: "UART links on the bench",
              lessons: [
                uartFrameFormatAndSettings,
                usbToTtlAdapters,
                findingASerialConsole,
                capturingUartWithALogicAnalyser,
              ],
            },
          ],
        },
        {
          slug: "spi-and-i2c",
          title: "SPI and I2C Devices",
          summary: "The two most common chip-to-chip buses: SPI clock modes and flash chips, then I2C addressing, pull-ups and sensor registers.",
          modules: [
            {
              slug: "spi",
              title: "SPI",
              lessons: [spiBasicsAndClockModes, readingAnSpiFlashChip],
            },
            {
              slug: "i2c",
              title: "I2C",
              lessons: [i2cAddressingAndPullUps, talkingToAnI2cSensor],
            },
          ],
        },
        {
          slug: "debug-and-system-buses",
          title: "Debug and System Buses",
          summary: "JTAG and SWD for debug access, USB as a device protocol, and CAN for reliable messages between many nodes.",
          modules: [
            {
              slug: "debug-ports",
              title: "Debug ports",
              lessons: [jtagChainAndTapStates, swdOnArmCortexM],
            },
            {
              slug: "host-and-system-buses",
              title: "Host and system buses",
              lessons: [usbDeviceBasics, canBusFramesAndArbitration],
            },
          ],
        },
      ],
    },
    {
      slug: "hardware-debugging-and-instrumentation",
      title: "Hardware Debugging and Instrumentation",
      summary: "A bench that protects the board and the person, oscilloscopes and logic analysers used with confidence, debug probes, and a repeatable method for finding faults.",
      status: "available",
      courses: [
        {
          slug: "safe-bench-setup",
          title: "Safe Bench Setup",
          summary: "Power supplies with current limits, ESD-safe handling, probing without shorts, and a lab notebook that makes a session reproducible.",
          modules: [
            {
              slug: "power-and-protection",
              title: "Power and protection",
              lessons: [
                benchSuppliesAndCurrentLimits,
                esdSafeHandlingOnTheBench,
                probingSafely,
                keepingALabNotebook,
              ],
            },
          ],
        },
        {
          slug: "oscilloscopes",
          title: "Oscilloscopes",
          summary: "Vertical scale, timebase and triggering, probe compensation and grounding, measurements from the trace, and telling circuit noise from measurement artifacts.",
          modules: [
            {
              slug: "using-a-scope",
              title: "Using a scope",
              lessons: [
                oscilloscopeControlsAndTriggering,
                probeCompensationAndGrounding,
                measuringAmplitudeTimeAndFrequency,
                spottingNoiseAndRinging,
              ],
            },
          ],
        },
        {
          slug: "logic-analysers",
          title: "Logic Analysers",
          summary: "Thresholds, sample rates and depth, protocol decoding, triggers that catch rare events, and captures that stand as evidence.",
          modules: [
            {
              slug: "digital-capture",
              title: "Digital capture and decode",
              lessons: [
                logicAnalyserBasics,
                protocolDecodersInPractice,
                patternAndStateTriggers,
                capturingAndAnnotatingEvidence,
              ],
            },
          ],
        },
        {
          slug: "debuggers-and-fault-finding",
          title: "Debuggers and Fault Finding",
          summary: "Connecting SWD and JTAG probes, using breakpoints and memory views, driving OpenOCD and GDB, and a method that reaches the root cause.",
          modules: [
            {
              slug: "debug-sessions",
              title: "Debug sessions",
              lessons: [
                swdAndJtagProbes,
                breakpointsSteppingAndMemoryViews,
                openocdAndGdbBasics,
                aMethodForFindingFaults,
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "hardware-reverse-engineering",
      title: "PCB Design and Hardware Reverse Engineering",
      summary: "Read a real board layer by layer, identify its parts from markings and datasheets, trace circuits into a schematic, then design, route and order a board of your own.",
      status: "available",
      courses: [
        {
          slug: "reading-a-pcb",
          title: "Reading a PCB",
          summary: "Layers, traces, vias and planes, the silkscreen and reference designators, the packages parts come in, and how to photograph and document a board before you touch it.",
          modules: [
            {
              slug: "board-anatomy",
              title: "Board anatomy and documentation",
              lessons: [
                pcbLayersTracesAndVias,
                silkscreenReferenceDesignatorsAndTestPoints,
                throughHoleAndSmdPackages,
                photographingAndDocumentingABoard,
              ],
            },
          ],
        },
        {
          slug: "identifying-components",
          title: "Identifying Components",
          summary: "Decode IC markings and package codes, find the right datasheet, read passive component codes, and recognise the regulators, flash chips and microcontrollers that make a board work.",
          modules: [
            {
              slug: "parts-and-paperwork",
              title: "Parts and paperwork",
              lessons: [
                icMarkingsAndPackageCodes,
                findingTheRightDatasheet,
                passiveComponentCodes,
                recognisingRegulatorsFlashAndMicrocontrollers,
              ],
            },
          ],
        },
        {
          slug: "tracing-circuits",
          title: "Tracing Circuits",
          summary: "Use continuity to follow a net, redraw a schematic from a physical board, find the power rails and ground, and locate debug headers and unpopulated pads.",
          modules: [
            {
              slug: "from-board-to-schematic",
              title: "From board to schematic",
              lessons: [
                continuityTracingWithAMultimeter,
                redrawingASchematicFromABoard,
                findingPowerRailsAndGround,
                locatingDebugHeadersAndUnpopulatedPads,
              ],
            },
          ],
        },
        {
          slug: "designing-a-board",
          title: "Designing a Board",
          summary: "Capture a schematic in KiCad, choose footprints and design rules, route with ground planes and decoupling, then order and assemble a simple PCB.",
          modules: [
            {
              slug: "kicad-workflow",
              title: "From schematic to manufactured board",
              lessons: [
                schematicCaptureInKicad,
                footprintsAndDesignRules,
                routingGroundPlanesAndDecoupling,
                orderingAndAssemblingASimplePcb,
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "hardware-cybersecurity",
      title: "Hardware Cybersecurity",
      summary: "Threat modelling a device, extracting and analysing its firmware, understanding debug interfaces and bootloaders, and designing secure boot, updates and protections against side-channel and fault attacks. Best taken after the other paths.",
      status: "available",
      courses: [
        {
          slug: "threat-modelling-hardware",
          title: "Threat Modelling Hardware",
          summary: "List a device's attack surfaces, decide what it protects and from whom, learn the legal and ethical boundaries, and set up a lab where testing is contained.",
          modules: [
            {
              slug: "surfaces-assets-and-scope",
              title: "Surfaces, assets and scope",
              lessons: [
                attackSurfacesOfAnEmbeddedDevice,
                assetsAttackersAndAccessLevels,
                threatModellingAnEmbeddedDevice,
                responsibleDisclosureAndLegalScope,
                workingOnlyOnDevicesYouOwn,
              ],
            },
          ],
        },
        {
          slug: "firmware-extraction-and-analysis",
          title: "Firmware Extraction and Analysis",
          summary: "Read a flash chip, read memory over a debug port, unpack an image into its parts, and find the secrets that should never have been in it.",
          modules: [
            {
              slug: "getting-the-firmware",
              title: "Getting and unpacking the firmware",
              lessons: [
                dumpingSpiFlash,
                readingFirmwareOverDebug,
                unpackingFirmwareImages,
                findingSecretsInFirmware,
              ],
            },
          ],
        },
        {
          slug: "debug-interface-exploitation",
          title: "Debug Interface Exploitation",
          summary: "What an exposed console, debug port or bootloader gives an attacker, how read-out protection changes the picture, and how to lock a device down without losing recovery.",
          modules: [
            {
              slug: "ports-and-bootloaders",
              title: "Ports, protection and bootloaders",
              lessons: [
                exposedUartConsoles,
                jtagSwdAndReadoutProtection,
                bootloaderWeaknesses,
                defendingDebugInterfaces,
              ],
            },
          ],
        },
        {
          slug: "secure-design-and-advanced-attacks",
          title: "Secure Design and Advanced Attacks",
          summary: "Chains of trust and secure boot, signed and encrypted updates, and the concepts behind side-channel and fault-injection attacks with the defences that reduce them.",
          modules: [
            {
              slug: "trust-and-updates",
              title: "Trust, updates and physical attacks",
              lessons: [
                secureBootAndChainsOfTrust,
                signedAndEncryptedUpdates,
                keyManagementAndSecureElements,
                sideChannelAttacksInConcept,
                faultInjectionInConcept,
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "electronics-simulation",
      title: "Electronics Simulation",
      summary: "Simulate a circuit before you build it: the SPICE analyses, the models behind the results, convergence and time step, tolerance and thermal work, and the point where a simulation has to give way to the bench.",
      status: "available",
      courses: [
        {
          slug: "how-simulation-works",
          title: "How Simulation Works",
          summary: "What a simulator is for, the analyses the SPICE family provides, where device models come from, and how sources and stimuli define the question being asked.",
          modules: [
            {
              slug: "simulation-basics",
              title: "Simulation basics",
              lessons: [
                whatASimulationIsFor,
                theSpiceFamilyAndItsAnalyses,
                deviceModelsAndWhereTheyComeFrom,
                sourcesAndStimuli,
              ],
            },
          ],
        },
        {
          slug: "running-an-analysis",
          title: "Running an Analysis",
          summary: "Time step and initial conditions, convergence failures and what they mean, AC analysis in the frequency domain, and measuring a result instead of reading it off a plot.",
          modules: [
            {
              slug: "time-and-frequency",
              title: "Time and frequency",
              lessons: [
                timeStepAndInitialConditions,
                convergenceAndWhyARunStops,
                acAnalysisAndTheFrequencyDomain,
                measuringASimulation,
              ],
            },
          ],
        },
        {
          slug: "models-and-trust",
          title: "Models and Trust",
          summary: "Digital and mixed-signal simulation, running firmware in a model, and the honest limits of a result: when the model misleads and how tolerance corners and Monte Carlo runs replace a single number.",
          modules: [
            {
              slug: "models-and-margins",
              title: "Models and margins",
              lessons: [
                digitalAndMixedSignalSimulation,
                simulatingFirmwareAndMicrocontrollers,
                whenTheModelMisleadsYou,
                toleranceCornersAndMonteCarlo,
              ],
            },
          ],
        },
        {
          slug: "simulation-in-the-design-loop",
          title: "Simulation in the Design Loop",
          summary: "Thermal models, signal integrity on a real board, simulations that run as tests, and the boundary where the bench takes over.",
          modules: [
            {
              slug: "board-level-simulation",
              title: "Board-level simulation",
              lessons: [
                powerHeatAndThermalModels,
                signalIntegrityOnTheBoard,
                runningASimulationAsATest,
                whereSimulationStopsAndTheBenchStarts,
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "hardware-hacking-lab",
      title: "Hardware Hacking Lab",
      summary: "The practical half of hardware security: set up a lawful bench, survey a board, reach its debug port, pull firmware, then move to glitching, side channels, patching and a written finding.",
      status: "available",
      courses: [
        {
          slug: "setting-up-the-lab",
          title: "Setting Up the Lab",
          summary: "Rules and consent, a teardown that records what it finds, locating the debug port, and taking a defensible copy of the flash.",
          modules: [
            {
              slug: "scope-and-first-access",
              title: "Scope and first access",
              lessons: [
                rulesScopeAndConsent,
                teardownAndBoardSurvey,
                findingTheDebugPort,
                dumpingTheSpiFlash,
              ],
            },
          ],
        },
        {
          slug: "getting-inside",
          title: "Getting Inside",
          summary: "Read a firmware image, attach an SWD probe, and understand what fault injection and side channels can reveal.",
          modules: [
            {
              slug: "images-and-interfaces",
              title: "Images and interfaces",
              lessons: [
                readingAFirmwareImage,
                attachingAnSwdProbe,
                faultInjection,
                sideChannels,
              ],
            },
          ],
        },
        {
          slug: "breaking-and-proving",
          title: "Breaking and Proving",
          summary: "Bootloader and console abuse, bus sniffing and replay, making a glitch repeatable, and patching an image with a way back.",
          modules: [
            {
              slug: "attacks-that-repeat",
              title: "Attacks that repeat",
              lessons: [
                bootloaderAndConsoleAbuse,
                busSniffingAndReplay,
                makingAGlitchRepeatable,
                patchingAndReflashing,
              ],
            },
          ],
        },
        {
          slug: "reporting-and-defending",
          title: "Reporting and Defending",
          summary: "Physical attacks and radio targets, writing a finding the owner can act on, and closing with the ethics, law and hardening that decide what gets built next.",
          modules: [
            {
              slug: "finishing-the-work",
              title: "Finishing the work",
              lessons: [
                physicalAttacks,
                radioTargets,
                writingItUp,
                ethicsLawAndHardening,
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "pcb-design-and-layout",
      title: "PCB Design and Layout",
      summary: "Design the board, not just the circuit: stackup, return paths, current, impedance, placement, power, vias and the manufacturing, thermal and test decisions that decide whether it works and can be built.",
      status: "available",
      courses: [
        {
          slug: "from-schematic-to-stackup",
          title: "From Schematic to Stackup",
          summary: "The netlist and the footprint, the layer stackup, return paths, and sizing a trace for its current.",
          modules: [
            {
              slug: "board-foundations",
              title: "Board foundations",
              lessons: [
                fromCircuitToBoard,
                theStackup,
                returnPaths,
                tracesAndCurrent,
              ],
            },
          ],
        },
        {
          slug: "routing-with-intent",
          title: "Routing with Intent",
          summary: "Controlled impedance, length matching and skew, placement with courtyards and keep-outs, and the power distribution network.",
          modules: [
            {
              slug: "impedance-and-placement",
              title: "Impedance and placement",
              lessons: [
                controlledImpedance,
                highSpeedRouting,
                placement,
                powerDistribution,
              ],
            },
          ],
        },
        {
          slug: "manufacturing-and-physical",
          title: "Manufacturing and the Physical Board",
          summary: "Vias and aspect ratio, mask, silk and finish, packages that fight back, and the design rules and DFM checks a fab applies.",
          modules: [
            {
              slug: "what-the-fab-sees",
              title: "What the fab sees",
              lessons: [
                vias,
                maskSilkAndFinish,
                packagesThatFightBack,
                designRulesAndDfm,
              ],
            },
          ],
        },
        {
          slug: "finishing-a-real-board",
          title: "Finishing a Real Board",
          summary: "EMC-aware layout, thermal design, testability, the fabrication package, assembly, and the review that happens before an order is placed.",
          modules: [
            {
              slug: "emc-thermal-and-test",
              title: "EMC, thermal and test",
              lessons: [emcAwareLayout, thermalDesign, testability],
            },
            {
              slug: "build-and-review",
              title: "Build and review",
              lessons: [whatTheFabNeeds, assembly, reviewBeforeYouOrder],
            },
          ],
        },
      ],
    },
  ],
};
