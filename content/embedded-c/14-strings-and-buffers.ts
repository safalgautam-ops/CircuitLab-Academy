import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const stringsAndBuffers: LessonContent = {
  slug: "strings-and-buffers",
  title: "Strings, buffers and overflows",
  summary: "How C strings are just byte arrays ending in a zero, why strcpy and even strncpy are dangerous, and how to copy received text into a fixed buffer safely.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Explain how C stores a string and why the terminating zero matters.",
    "Explain how a buffer overflow happens and why strcpy and strncpy can cause one.",
    "Copy untrusted input into a fixed-size buffer safely and detect truncation.",
  ],
  prerequisites: ["pointer-arithmetic-and-arrays"],
  blocks: [
    { type: "heading", text: "Why strings deserve their own lesson" },
    { type: "paragraph", text: "Firmware handles text all the time: commands typed into a serial console, Wi-Fi network names, values in a configuration file, replies from a GPS module. C has no real string type. A string is just an array of char with a zero byte at the end, and every string function relies on finding that zero. Combine that with fixed-size buffers and arrays that do not know their own length, and you get the buffer overflow, the single best-known class of software vulnerability. Learning to handle strings safely is one of the most valuable habits in embedded C." },
    { type: "key-terms", terms: [
      { term: "C string", meaning: "A sequence of characters stored in a char array and ended by a zero byte, written '\\0'." },
      { term: "Null terminator", meaning: "The '\\0' byte that marks the end of a string. Functions such as printf and strlen read until they find it." },
      { term: "Buffer", meaning: "A fixed-size block of memory set aside to hold data, such as char line[32] for one line of serial input." },
      { term: "Buffer overflow", meaning: "Writing more data into a buffer than it can hold, so the extra bytes overwrite whatever sits next to it in memory." },
      { term: "Truncation", meaning: "Cutting data short to fit a buffer. Safe if detected and handled; a bug if it goes unnoticed." },
      { term: "Untrusted input", meaning: "Data from outside the program (a UART, the network, a file) whose length and content you do not control." },
    ] },
    { type: "heading", text: "How C stores text" },
    { type: "paragraph", text: "The string \"hello\" is stored as six bytes: the five letters and a zero. strlen counts the characters before the zero (5), while sizeof on the literal counts the storage (6). A buffer that must hold a string of up to N characters therefore needs N + 1 bytes. If the zero is missing, a function like printf keeps reading past the end of the array until it happens to find a zero somewhere in memory, printing garbage or leaking data." },
    { type: "code", language: "bash", filename: "terminal", code: "strlen(\"hello\") = 5    (characters before the terminator)\nsizeof(\"hello\") = 6    (the five letters plus '\\0')\n", caption: "Real output from a small test program. Always budget one extra byte for the terminator." },
    { type: "heading", text: "How an overflow happens" },
    { type: "paragraph", text: "strcpy copies characters until it reaches the source's terminator. It has no idea how big the destination is. If the source is longer than the destination buffer, strcpy keeps writing past the end. On the stack, the bytes just past a local buffer can include other variables and the saved return address you met in the stack lesson." },
    { type: "code", language: "c", filename: "overflow.c", code: "#include <string.h>\n\n/* DANGEROUS: received comes from outside and may be any length. */\nvoid read_command(const char *received) {\n    char cmd[8];\n    strcpy(cmd, received);   /* writes past cmd if received is 8 or more characters */\n    (void)cmd;\n}\n", caption: "This compiles without a warning, because the compiler cannot know how long received will be." },
    { type: "code", language: "bash", filename: "terminal", code: "$ gcc -g -fsanitize=address overflow.c -o ov && ./ov   # called with \"set_led_brightness 255\"\n==8020==ERROR: AddressSanitizer: stack-buffer-overflow on address 0x7b9cb6af0028 ...\nWRITE of size 23 at 0x7b9cb6af0028 thread T0\nSUMMARY: AddressSanitizer: stack-buffer-overflow /tmp/c4/overflow.c:4 in read_command\n", caption: "A real run with AddressSanitizer, which you will use properly in the lab at the end of this course. 23 bytes (22 characters plus the terminator) were written into an 8-byte buffer. Without the sanitizer the program might seem to work, or crash later somewhere unrelated." },
    { type: "heading", text: "strncpy is not the fix" },
    { type: "paragraph", text: "strncpy takes a maximum length, so it looks safe, but it has a nasty surprise: if the source is as long as the limit or longer, it copies exactly that many characters and does not add a terminator. The buffer is then a string with no end. The safer choice in standard C is snprintf, which never writes more than the size you give, always adds a terminator when the size is at least 1, and returns the length it wanted to write, so you can detect truncation." },
    { type: "code", language: "c", filename: "copy_name.c", code: "#include <stdio.h>\n#include <string.h>\n\n/* name_out must have room for size bytes. input comes from outside (for example a UART). */\nvoid copy_name(char *name_out, size_t size, const char *input) {\n    /* Unsafe: strncpy does not add a terminator when input is too long. */\n    strncpy(name_out, input, size);\n    printf(\"after strncpy, terminated? %s\\n\", memchr(name_out, '\\0', size) ? \"yes\" : \"no\");\n\n    /* Safe: snprintf always terminates and reports the length it wanted. */\n    int needed = snprintf(name_out, size, \"%s\", input);\n    if (needed < 0 || (size_t)needed >= size) {\n        printf(\"truncated: wanted %d chars, kept \\\"%s\\\"\\n\", needed, name_out);\n    }\n}\n", caption: "Both approaches side by side, writing into an 8-byte buffer." },
    { type: "code", language: "bash", filename: "terminal", code: "$ ./str              # input \"temperature\" (11 characters) into char name[8]\nafter strncpy, terminated? no\ntruncated: wanted 11 chars, kept \"tempera\"\n\n$ ./str ok           # input that fits\nafter strncpy, terminated? yes\n", caption: "A real run. strncpy left the buffer unterminated; snprintf kept 7 characters plus the terminator and reported that it wanted 11." },
    { type: "callout", tone: "info", title: "A rule for every buffer", text: "Every function that writes into a buffer should take the buffer's size as a parameter, and every caller should pass sizeof the real buffer. Then check the result: decide on purpose whether truncated input is rejected, shortened with a warning, or handled some other way." },
    { type: "reasoning", title: "Why snprintf is safe where strcpy is not", points: [
      { claim: "It is told the destination size.", explanation: "snprintf receives the buffer size and never writes more than that many bytes, terminator included." },
      { claim: "It always terminates.", explanation: "With a size of at least 1, the result is always a proper string, so later reads stop in the right place." },
      { claim: "It reports what it wanted.", explanation: "The return value is the length the full output would have needed, so comparing it with the size detects truncation." },
    ] },
    { type: "worked-example", title: "Sizing a buffer for a serial command", problem: "A device accepts commands like LED=ON or BRIGHT=255 over a UART. The longest valid command is 10 characters. How big must the receive buffer be, and what should the code do with a 40-character line?", steps: [
      "The longest valid command is 10 characters, and a C string needs one more byte for the terminator: 11 bytes.",
      "Declare char line[11]; or round up to char line[16]; for a little headroom, and always pass sizeof line to the copying or reading function.",
      "A 40-character line cannot be a valid command. Read it with a size limit so it cannot overflow, then detect that it was too long.",
      "Reject it with an error reply instead of acting on a cut-off fragment, which might accidentally form a different valid command.",
    ], answer: "At least 11 bytes (10 characters plus the terminator), commonly rounded up. Over-long input is never copied past the buffer: it is read with a limit, detected as too long and rejected." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Forgetting the extra byte for the terminator. Using strcpy, strcat, sprintf or gets with input you do not control. Trusting strncpy to terminate. Passing sizeof a pointer instead of sizeof the real buffer. Ignoring truncation and acting on half a command." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Buffer overflows in text handling are the classic way attackers take control of software, and firmware command parsers, web interfaces and protocol handlers are frequent targets. In hardware security work you will often see devices that copy a received string into a fixed buffer without a length check. Recognising the pattern, and knowing the safe alternative, is the foundation for understanding those findings and fixing them." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A C string is a char array ending in '\\0'; a string of N characters needs N + 1 bytes.",
      "strcpy does not know the destination size, so long input overflows the buffer.",
      "strncpy can leave a buffer with no terminator; snprintf always terminates and reports truncation.",
      "Pass buffer sizes everywhere, treat outside input as untrusted, and reject input that is too long.",
    ] },
  ],
  resources: [ref.cRef("strncpy", "string/byte/strncpy"), ref.cRef("snprintf and printf family", "io/fprintf"), ref.cwe(121, "Stack-based Buffer Overflow"), ref.asan, ref.certC],
  assessment: {
    title: "Checkpoint: strings and buffers",
    passingPercent: 67,
    questions: [
      { id: "size", type: "numeric", prompt: "What is the smallest char array that can hold the string \"PICO2W\"?", unit: "bytes", answer: 7, relativeTolerance: 0, explanation: "Six characters plus the terminating zero = 7 bytes." },
      { id: "strncpy", type: "single-choice", prompt: "char buf[4]; strncpy(buf, \"ABCDEF\", sizeof buf); What is wrong with buf afterwards?", options: [
        { id: "a", text: "Nothing; it holds \"ABC\" with a terminator" },
        { id: "b", text: "It holds A, B, C, D and no terminator, so it is not a valid string" },
        { id: "c", text: "It overflowed by two bytes" },
      ], correctOptionId: "b", explanation: "strncpy copied exactly 4 characters and added no '\\0' because the source was longer than the limit." },
      { id: "snprintf", type: "numeric", prompt: "snprintf(buf, 8, \"%s\", \"temperature\") returns which number? (\"temperature\" has 11 characters.)", unit: "", answer: 11, relativeTolerance: 0, explanation: "snprintf returns the length the full output needed (11), even though it only stored 7 characters plus the terminator." },
      { id: "why", type: "single-choice", prompt: "Why can strcpy cause a buffer overflow?", options: [
        { id: "a", text: "It copies until the source's terminator without knowing the destination's size" },
        { id: "b", text: "It always copies 8 bytes" },
        { id: "c", text: "It only works on numbers" },
      ], correctOptionId: "a", explanation: "strcpy has no size parameter, so a long source writes past the end of a small destination." },
    ],
  },
};
