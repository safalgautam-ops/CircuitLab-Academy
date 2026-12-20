import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const heapAndDynamicMemory: LessonContent = {
  slug: "heap-and-dynamic-memory",
  title: "The heap, malloc and why firmware avoids it",
  summary: "How malloc and free manage the heap, what fragmentation and leaks do to a device that runs for years, and the fixed-size memory pool that firmware uses instead.",
  estimatedMinutes: 26,
  reviewStatus: "draft",
  objectives: [
    "Use malloc and free correctly, including checking for NULL.",
    "Explain heap fragmentation and memory leaks with a concrete example.",
    "Write and reason about a fixed-size memory pool as a firmware alternative to malloc.",
  ],
  prerequisites: ["the-stack-and-function-calls"],
  blocks: [
    { type: "heading", text: "Why a heap exists" },
    { type: "paragraph", text: "The stack is perfect for data that lives exactly as long as one function call. But sometimes a program needs memory whose size is only known at run time, or that must outlive the function that created it, for example a buffer for a message whose length arrives over the network. For that, C offers the heap: a pool of RAM you can ask for pieces of with malloc and give back with free. On a PC this is everyday practice. On a small device that must run unattended for years, it brings risks that most firmware standards treat as serious enough to avoid malloc after startup entirely." },
    { type: "key-terms", terms: [
      { term: "Heap", meaning: "A region of RAM managed at run time, from which blocks are handed out on request and returned when no longer needed." },
      { term: "malloc", meaning: "Standard function that reserves a block of the requested size on the heap and returns a pointer to it, or NULL if it cannot." },
      { term: "free", meaning: "Returns a block from malloc to the heap so it can be reused. The pointer must not be used afterwards." },
      { term: "Memory leak", meaning: "Memory that was allocated and never freed, so it is lost until reset. Leaks slowly use up the heap." },
      { term: "Fragmentation", meaning: "Free memory split into many small gaps, so a large request fails even though enough total memory is free." },
      { term: "Memory pool", meaning: "A fixed number of same-sized blocks set aside at build time and handed out on request, with no fragmentation." },
    ] },
    { type: "heading", text: "Using malloc and free correctly" },
    { type: "paragraph", text: "malloc takes a size in bytes and returns a pointer to that much memory, or NULL if there is not enough. The memory is not cleared: it contains whatever was there before. Every successful malloc must be matched by exactly one free when you are done, and after free the pointer must not be used again." },
    { type: "code", language: "c", filename: "message.c", code: "#include <stdint.h>\n#include <stdlib.h>\n#include <string.h>\n\n/* Copy a received message into memory that outlives this function. */\nuint8_t *store_message(const uint8_t *data, size_t len) {\n    uint8_t *copy = malloc(len);\n    if (copy == NULL) {\n        return NULL;          /* always check: the heap can run out */\n    }\n    memcpy(copy, data, len);\n    return copy;              /* the caller now owns copy and must free it */\n}\n\nvoid handle(const uint8_t *data, size_t len) {\n    uint8_t *msg = store_message(data, len);\n    if (msg == NULL) {\n        return;               /* handle the failure, do not crash */\n    }\n    /* ... use msg ... */\n    free(msg);                /* exactly once, then never touch msg again */\n    msg = NULL;               /* a habit that makes accidental reuse obvious */\n}\n", caption: "Check every malloc for NULL, decide clearly who owns the memory, and free it exactly once." },
    { type: "heading", text: "What goes wrong in long-running firmware" },
    { type: "paragraph", text: "Three problems make the heap risky on embedded devices. Leaks: if one code path forgets to free, a little memory is lost every time it runs, and after days or months the heap is empty and malloc starts returning NULL. Fragmentation: allocating and freeing blocks of different sizes leaves holes, so a large request can fail even when plenty of memory is free in total. And unpredictability: how long malloc takes, and whether it succeeds, depends on the whole history of the heap, which makes it hard to guarantee timing or prove the device will never run out." },
    { type: "callout", tone: "info", title: "What safety standards say", text: "Coding standards for safety-critical embedded software, such as MISRA C, restrict dynamic allocation, and many teams follow the rule 'allocate during startup only, never after'. The CERT C standard also lists rules about freeing memory exactly once and not using it after free, because those mistakes are common and dangerous." },
    { type: "heading", text: "The firmware alternative: a fixed-size pool" },
    { type: "paragraph", text: "When firmware needs blocks at run time, a common answer is a memory pool: a fixed number of equal-sized blocks reserved at build time. Because every block is the same size, a freed block always fits the next request, so there is no fragmentation. The total cost is known when you build, and it shows up in .bss where size can report it." },
    { type: "code", language: "c", filename: "pool.c", code: "#include <stdint.h>\n#include <stddef.h>\n\n#define BLOCK_SIZE  32u\n#define BLOCK_COUNT 8u\n\nstatic uint8_t pool[BLOCK_COUNT][BLOCK_SIZE];  /* lives in .bss: size known at build time */\nstatic uint8_t in_use[BLOCK_COUNT];\n\nvoid *pool_alloc(void) {\n    for (size_t i = 0; i < BLOCK_COUNT; i++) {\n        if (!in_use[i]) {\n            in_use[i] = 1;\n            return pool[i];\n        }\n    }\n    return NULL;  /* pool exhausted: the caller must handle this */\n}\n\nvoid pool_free(void *block) {\n    for (size_t i = 0; i < BLOCK_COUNT; i++) {\n        if (block == pool[i]) {\n            in_use[i] = 0;\n            return;\n        }\n    }\n}\n", caption: "Eight 32-byte blocks. Tested on Linux: allocations 0 to 7 succeed, the ninth returns NULL, and after one free the next allocation succeeds again. size reports 264 bytes of bss (8 x 32 + 8 flags)." },
    { type: "paragraph", text: "This simple version searches linearly and is not safe to call from an interrupt and the main loop at the same time; production pools use a free list and protect it, which you will learn in the real-time course. The idea is what matters: decide the worst case at build time, and make running out a handled error rather than a mystery." },
    { type: "reasoning", title: "Why fragmentation makes large requests fail", points: [
      { claim: "malloc needs one contiguous block.", explanation: "A request for 500 bytes needs 500 bytes in a row; two separate 300-byte gaps do not add up to a usable block." },
      { claim: "Freeing blocks of different sizes leaves gaps.", explanation: "Each freed block becomes a hole between blocks still in use, and the holes may each be too small for the next large request." },
      { claim: "Total free memory is not the number that matters.", explanation: "What matters is the largest free contiguous block, which can be much smaller than the total free space." },
    ] },
    { type: "worked-example", title: "Enough free memory, but malloc fails", problem: "A device has a 1000-byte heap. It allocates block A (300 bytes), then B (300), then C (300), one after another from the start. It then frees A and C. How much heap is free in total, what is the largest free block, and will a request for 500 bytes succeed? (Ignore the allocator's small bookkeeping overhead.)", steps: [
      "Layout after the three allocations: A at 0 to 299, B at 300 to 599, C at 600 to 899, and 100 unused bytes at 900 to 999.",
      "After freeing A and C: free gaps are 0 to 299 (300 bytes) and 600 to 999 (C's 300 plus the 100 unused, joined into 400 bytes).",
      "Total free: 300 + 400 = 700 bytes.",
      "Largest single free block: 400 bytes, because B still sits in the middle.",
      "A 500-byte request needs 500 contiguous bytes, and the largest gap is only 400.",
    ], answer: "700 bytes are free in total, but the largest block is 400 bytes, so the 500-byte request fails and malloc returns NULL. With fixed-size pool blocks this situation cannot happen, because every free block fits every request." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Not checking malloc for NULL. Forgetting to free on an error path (a leak). Freeing the same pointer twice. Using memory after freeing it. Assuming malloc clears memory (calloc does; malloc does not). Calling malloc from an interrupt handler, where the heap may be in the middle of being changed by the main loop." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Use-after-free (CWE-416) and double free (CWE-415) are major classes of real vulnerabilities: a freed block can be handed out again for different data, and a dangling pointer then reads or writes someone else's memory. Firmware that avoids run-time allocation, or uses simple fixed pools with clear ownership, removes much of this risk by design." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "malloc gives run-time memory from the heap; always check for NULL and free exactly once.",
      "Leaks, fragmentation and unpredictable timing make the heap risky for firmware that runs for years.",
      "Fragmentation means large requests can fail even with plenty of total free memory.",
      "A fixed-size memory pool reserves blocks at build time and cannot fragment.",
      "Many embedded teams allocate only at startup, or not at all.",
    ] },
  ],
  resources: [ref.cRef("malloc", "memory/malloc"), ref.certC, ref.cwe(416, "Use After Free"), ref.knr],
  assessment: {
    title: "Checkpoint: the heap",
    passingPercent: 67,
    questions: [
      { id: "null", type: "single-choice", prompt: "What must you always do with the pointer malloc returns?", options: [
        { id: "a", text: "Check it for NULL before using it" },
        { id: "b", text: "Add 1 to it" },
        { id: "c", text: "Cast it to int" },
      ], correctOptionId: "a", explanation: "malloc returns NULL when it cannot satisfy the request; using a NULL pointer is a crash or worse." },
      { id: "frag", type: "single-choice", prompt: "A heap has 600 bytes free in total, split into three gaps of 200 bytes. A program asks for 300 bytes. What happens?", options: [
        { id: "a", text: "It succeeds, because 600 is more than 300" },
        { id: "b", text: "It fails, because no single free block is 300 bytes long" },
        { id: "c", text: "malloc joins the gaps automatically" },
      ], correctOptionId: "b", explanation: "malloc needs one contiguous block. This is fragmentation." },
      { id: "pool", type: "numeric", prompt: "A pool has 16 blocks of 64 bytes plus one 1-byte in-use flag per block. How many bytes of .bss does it use, ignoring padding?", unit: "bytes", answer: 1040, relativeTolerance: 0, explanation: "16 x 64 = 1024 bytes of blocks, plus 16 flag bytes = 1040." },
      { id: "leak", type: "single-choice", prompt: "What is a memory leak?", options: [
        { id: "a", text: "Allocated memory that is never freed, so it is lost until reset" },
        { id: "b", text: "RAM losing its contents at power-off" },
        { id: "c", text: "Reading memory you are not allowed to read" },
      ], correctOptionId: "a", explanation: "A leak slowly uses up the heap until allocations fail." },
    ],
  },
};
