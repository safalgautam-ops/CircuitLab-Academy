import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const faultInjectionInConcept: LessonContent = {
  slug: "fault-injection-in-concept",
  title: "Fault injection in concept",
  summary: "How a brief disturbance to power or clock can make a chip skip a check, why that defeats otherwise sound protections, and how defenders detect and resist it.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Explain what a fault injection does to a processor.",
    "Describe the common fault sources and the kinds of fault they produce.",
    "Name the countermeasures that detect or resist faults.",
  ],
  prerequisites: ["side-channel-attacks-in-concept"],
  blocks: [
    { type: "heading", text: "Making a chip misbehave for one cycle" },
    {
      type: "key-terms",
      terms: [
        { term: "Fault injection", meaning: "Deliberately disturbing a device so it makes an error at a chosen moment." },
        { term: "Voltage glitch", meaning: "A brief dip or spike in the supply that can cause a logic error." },
        { term: "Clock glitch", meaning: "A shortened or stretched clock cycle that violates timing." },
        { term: "Electromagnetic fault injection", meaning: "A pulse from a coil that disturbs nearby logic." },
        { term: "Instruction skip", meaning: "A fault that causes one instruction, often a check, not to execute." },
        { term: "Redundancy", meaning: "Doing a check or calculation more than once and comparing the results." },
        { term: "Glitch detector", meaning: "Circuitry that notices abnormal voltage, clock or temperature." },
      ],
    },
    {
      type: "paragraph",
      text: "Digital logic assumes that signals settle before the next clock edge. If the supply voltage drops for a few nanoseconds, or the clock is shortened, a path may not have finished switching, and a register can capture the wrong value. Usually that causes a crash. Occasionally it causes exactly the error an attacker wants: a comparison returns true, a branch is skipped, a counter fails to increment or a byte is read incorrectly. Fault injection is the deliberate pursuit of that occasional, useful error.",
    },
    {
      type: "table",
      caption: "Fault sources and typical effects",
      headers: ["Source", "How it is applied", "Common effect"],
      rows: [
        ["Voltage glitch", "A controlled dip on the supply", "Instruction skip, corrupted read, bypassed check"],
        ["Clock glitch", "A shortened clock period", "Setup violation, wrong data latched"],
        ["Electromagnetic pulse", "A coil near the die", "Local bit flips, instruction corruption"],
        ["Temperature", "Heating or cooling", "Timing changes, unreliable operation"],
        ["Laser", "Focused light on the die", "Precise bit flips, requires decapsulation"],
        ["Supply ramp", "A slow or fast power ramp", "Boot state errors, protection bypass"],
      ],
    },
    {
      type: "paragraph",
      text: "The attack is a search. The attacker varies the timing and amplitude of the disturbance and watches for a useful outcome, such as the device accepting an invalid signature or enabling a locked debug port. The search space can be large, so a successful attack often combines a side channel, which shows when the check happens, with a fault, which skips it. This is why protections are evaluated together: a leak that reveals timing can make a fault practical.",
    },
    {
      type: "callout",
      tone: "safety",
      title: "Low voltage only, and only your own hardware",
      text: "Fault injection on a development board uses low voltages and a current-limited supply. It can still damage the board, and a mistake with the supply or the probe can destroy it. Never attempt it on equipment you do not own, and never on a device that controls something physical without isolating the load.",
    },
    { type: "heading", text: "Defences" },
    {
      type: "paragraph",
      text: "The first defence is detection. Voltage, clock, temperature and light sensors can notice an abnormal condition and reset the device or clear secrets before the fault is useful. The second is redundancy: perform a critical check twice on different data paths or at different times and compare, so a single fault cannot make both agree on the wrong answer. The third is design: make the security decision depend on more than one condition, so skipping one instruction is not enough.",
    },
    {
      type: "paragraph",
      text: "Fail-safe behaviour matters as much as detection. If a fault is detected, the device should stop, clear temporary secrets and require a clean boot, rather than continuing with a state that may be compromised. Repeated fault attempts should be counted and rate-limited where the hardware allows. The response should be tested by simulating faults, for example with a debugger that skips an instruction, to confirm the device actually reacts.",
    },
    {
      type: "paragraph",
      text: "No defence makes faults impossible. The goal is to raise the number of attempts and the precision required, and to make a successful fault detectable. Certification schemes assess this resistance at defined levels, and the appropriate level depends on the value of the asset and the attacker's budget, just as with side channels.",
    },
    {
      type: "reasoning",
      title: "Reasoning about fault resistance",
      points: [
        { claim: "Identify the single check whose skip would be catastrophic.", explanation: "Signature verification, debug unlock and key release are typical targets." },
        { claim: "Ask whether the device would notice the fault.", explanation: "A detector or a redundant check turns a silent bypass into a reset." },
        { claim: "Test the response by simulating a fault.", explanation: "Skipping an instruction in a debugger shows whether the fail-safe path works." },
      ],
    },
    {
      type: "worked-example",
      title: "How narrow is the glitch window?",
      problem: "A chip runs at 24 MHz. A voltage glitch is 10 ns wide and must fall within one clock period to affect the target instruction. What fraction of a period does the glitch cover, and how many attempts would a random search need on average?",
      steps: [
        "Period = 1 / 24 MHz = 41.67 ns.",
        "The glitch covers 10 / 41.67 = 0.24 of a period, about 24 percent.",
        "A random offset within the period hits the target about once in 1 / 0.24 = 4.2 attempts.",
        "The real search is harder, because the glitch must also be aligned with the instruction and the right amplitude, so the practical number is far larger.",
      ],
      answer: "About 24 percent of a period and roughly 4 attempts for a random offset, before accounting for instruction alignment and amplitude. The estimate shows why precise timing knowledge matters more than brute force.",
    },
    {
      type: "callout",
      tone: "security",
      title: "A skipped check is a design finding",
      text: "If one instruction skip defeats a security control, the control is fragile. The fix is not only a glitch detector but a design in which the secure state depends on several consistent checks, so a single fault cannot produce a false success.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A fault is a deliberate disturbance that makes logic capture a wrong value.",
        "Voltage, clock, electromagnetic and optical sources produce different faults.",
        "Attacks combine side-channel timing with a precisely timed fault.",
        "Detection, redundancy and fail-safe behaviour raise the cost of a successful fault.",
      ],
    },
  ],
  resources: [ref.chipwhisperer, ref.andersonSecurity, ref.psaCertified],
  assessment: {
    title: "Checkpoint: fault injection",
    passingPercent: 67,
    questions: [
      {
        id: "what",
        type: "single-choice",
        prompt: "What is fault injection?",
        options: [
          { id: "a", text: "Deliberately disturbing a device so it makes an error at a chosen moment" },
          { id: "b", text: "Inserting a bug into the source code" },
          { id: "c", text: "Replacing a component with a faulty one" },
        ],
        correctOptionId: "a",
        explanation: "The disturbance is external and timed, not a code change or a bad part.",
      },
      {
        id: "window",
        type: "numeric",
        prompt: "A 20 ns glitch on a chip running at 50 MHz covers what percentage of one clock period? Give your answer to the nearest whole percent.",
        unit: "%",
        answer: 100,
        relativeTolerance: 0.02,
        explanation: "Period = 20 ns at 50 MHz, so a 20 ns glitch covers the whole period.",
      },
      {
        id: "effect",
        type: "single-choice",
        prompt: "Which outcome is the classic goal of a fault attack?",
        options: [
          { id: "a", text: "Skipping a security check such as signature verification" },
          { id: "b", text: "Making the device boot faster" },
          { id: "c", text: "Increasing the flash size" },
        ],
        correctOptionId: "a",
        explanation: "A single skipped check can bypass an otherwise sound control.",
      },
      {
        id: "defence",
        type: "single-choice",
        prompt: "Which is a fault countermeasure?",
        options: [
          { id: "a", text: "Detecting abnormal voltage or clock and resetting the device" },
          { id: "b", text: "Removing the debug connector" },
          { id: "c", text: "Encrypting the firmware image" },
        ],
        correctOptionId: "a",
        explanation: "Detection turns a silent bypass into a detectable reset.",
      },
    ],
  },
};
