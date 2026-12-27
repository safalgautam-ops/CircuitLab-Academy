import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const operatorsAndIntegerPromotion: LessonContent = {
  slug: "operators-and-integer-promotion",
  title: "Operators, conversions and integer promotion",
  summary: "How C evaluates arithmetic, when it silently converts between types, and the integer promotion rules that surprise people reading hardware values.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Use C's arithmetic, comparison and assignment operators correctly.",
    "Explain integer promotion and the usual arithmetic conversions.",
    "Predict the result of mixed signed and unsigned arithmetic.",
  ],
  prerequisites: ["fixed-width-integer-types"],
  blocks: [
    { type: "heading", text: "Why conversions deserve a whole lesson" },
    { type: "paragraph", text: "C constantly converts values between types without telling you. Add a uint8_t to an int, compare a signed number with an unsigned one, or divide two integers, and C quietly follows a set of rules that decide the result's type and value. These rules are sensible once you know them, but they cause real firmware bugs: a reading that should be negative becomes huge, or a division gives zero. This lesson makes the hidden conversions visible." },
    { type: "key-terms", terms: [
      { term: "Operand", meaning: "A value an operator works on. In a + b, both a and b are operands." },
      { term: "Integer promotion", meaning: "Before arithmetic, any integer type smaller than int is converted up to int." },
      { term: "Usual arithmetic conversions", meaning: "The rules that bring two operands of different types to a common type before combining them." },
      { term: "Implicit conversion", meaning: "A type change the compiler does for you, without a cast." },
      { term: "Cast", meaning: "An explicit, written conversion, such as (uint8_t)value, that says 'treat this as that type'." },
      { term: "Integer division", meaning: "Dividing two integers throws away the fractional part: 7 / 2 is 3, not 3.5." },
    ] },
    { type: "heading", text: "Integer promotion: small types become int" },
    { type: "paragraph", text: "Before C does arithmetic, any value in a type narrower than int (such as uint8_t or uint16_t on a 32-bit chip) is first promoted to int. So even when you add two bytes, the addition happens in int, and the result is an int. This is usually helpful, because it avoids overflow in the middle of a calculation, but it surprises people who expect the maths to stay 8-bit." },
    { type: "code", language: "c", filename: "promote.c", code: "#include <stdint.h>\n\nvoid promote_demo(void) {\n    uint8_t a = 200;\n    uint8_t b = 100;\n    uint8_t sum = a + b;  // a and b are promoted to int: 200 + 100 = 300\n                          // then 300 is stored back into 8 bits: 300 - 256 = 44\n    int wide = a + b;     // here the int result 300 is kept, because wide is an int\n    (void)sum;\n    (void)wide;\n}\n", caption: "The addition happens in int (300). Storing into a uint8_t truncates to 44; storing into an int keeps 300." },
    { type: "heading", text: "The signed and unsigned comparison trap" },
    { type: "paragraph", text: "After promotion, if one operand is a signed int-sized value and the other is an unsigned value of the same rank (for example int32_t and uint32_t on a 32-bit chip), C converts the signed one to unsigned. A small negative number then becomes a very large positive number, because the same bits are read as unsigned. Narrow types are protected by promotion: int8_t and uint8_t are both promoted to int first, so -1 < 10 behaves as you expect. The trap bites with int-width values, which is exactly what sensor counts, lengths and timers usually are." },
    { type: "code", language: "c", filename: "signed_trap.c", code: "#include <stdint.h>\n#include <stdbool.h>\n\nbool below_limit(void) {\n    int32_t  temp  = -1;   // a valid negative reading\n    uint32_t limit = 10;\n\n    // temp is converted to uint32_t (4294967295), so this is FALSE:\n    bool wrong = temp < limit;  // GCC warns here (-Wsign-compare)\n\n    // Fix: compare with both sides signed (and wide enough):\n    bool right = temp < (int32_t)limit;  // -1 < 10 is true\n    (void)wrong;\n    return right;\n}\n", caption: "With 32-bit types the signed value is converted to unsigned, so -1 < 10 is false. GCC warns about this with -Wall (-Wsign-compare). Casting limit is safe here because 10 fits in int32_t." },
    { type: "heading", text: "Integer division and the order of operations" },
    { type: "paragraph", text: "Dividing two integers discards the remainder, so 3 / 4 is 0. If you then multiply, the zero stays. The cure is to arrange the maths so you multiply before you divide, or to use a wider type. This matters for scaling sensor values, where naive ordering gives zero." },
    { type: "reasoning", title: "Why the conversions follow these rules", points: [
      { claim: "Promotion to int avoids losing data mid-calculation.", explanation: "Doing byte maths in int means an intermediate like 200 + 100 does not overflow before you store it; the loss only happens if you store back into a narrow type." },
      { claim: "A common type is needed to combine two operands.", explanation: "The processor adds two values of the same type, so C must first bring both to one type, and it picks a consistent rule to do so." },
      { claim: "Signed-to-unsigned reinterprets the bits.", explanation: "So -1 as a 32-bit unsigned value becomes the all-ones pattern, 4294967295, which is why mixed comparisons of int-width values go wrong." },
    ] },
    { type: "worked-example", title: "A scaling calculation that returns zero", problem: "You want a percentage: percent = (reading / full_scale) * 100, with reading = 300 and full_scale = 1000, all integers. You get 0 instead of 30. Why, and how do you fix it?", steps: [
      "reading / full_scale is 300 / 1000, which in integer division is 0 (the 0.3 is discarded).",
      "0 * 100 is still 0.",
      "Reorder so the multiply happens first: (reading * 100) / full_scale = 30000 / 1000 = 30.",
      "Check that reading * 100 does not overflow the type; here 30000 fits in int, so it is fine.",
    ], answer: "Integer division threw away the fraction. Multiply before dividing: (reading * 100) / full_scale gives 30, and confirm the intermediate value fits the type." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Expecting byte arithmetic to stay 8-bit (it is promoted to int). Comparing signed and unsigned values directly. Dividing before multiplying and losing the result to integer division. Forgetting that storing a wide result into a narrow type truncates it." },
    { type: "callout", tone: "info", title: "Turn on the warnings", text: "Compile with -Wall -Wextra -Wconversion. The compiler will warn about mixed signed and unsigned comparisons and about conversions that may lose data. On embedded projects these warnings catch exactly the bugs in this lesson before they reach hardware." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Values narrower than int are promoted to int before arithmetic, so byte maths happens in int.",
      "Mixing signed and unsigned int-width values converts the signed one to unsigned, turning a negative into a huge number; narrow types are promoted to int first and avoid this.",
      "Integer division discards the remainder; multiply before dividing when scaling.",
      "Enable compiler warnings to catch these conversions automatically.",
    ] },
  ],
  resources: [ref.cRef("implicit conversions", "language/conversion"), ref.knr, ref.gccManual],
  assessment: {
    title: "Checkpoint: operators and conversions",
    passingPercent: 67,
    questions: [
      { id: "div", type: "numeric", prompt: "In C, what is the value of the integer expression 7 / 2?", unit: "", answer: 3, relativeTolerance: 0, explanation: "Integer division discards the fraction: 7 / 2 is 3, not 3.5." },
      { id: "promote", type: "single-choice", prompt: "Two uint8_t values 200 and 100 are added and the result stored in an int. What is the int?", options: [
        { id: "a", text: "44, because byte maths wraps" },
        { id: "b", text: "300, because the operands are promoted to int before adding" },
        { id: "c", text: "0, because of overflow" },
      ], correctOptionId: "b", explanation: "Promotion means the addition happens in int (300). Truncation to 44 only happens if you store back into a uint8_t." },
      { id: "scale", type: "single-choice", prompt: "To compute a percentage of integers without getting zero, you should...", options: [
        { id: "a", text: "divide first, then multiply" },
        { id: "b", text: "multiply first, then divide, checking the intermediate fits the type" },
        { id: "c", text: "always use uint8_t" },
      ], correctOptionId: "b", explanation: "Multiplying before dividing keeps the precision that integer division would otherwise discard." },
    ],
  },
};
