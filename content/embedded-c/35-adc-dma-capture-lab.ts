import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs as ef } from "../electronics-foundations/shared";
import { ref } from "./shared";

export const adcDmaCaptureLab: LessonContent = {
  slug: "adc-dma-capture-lab",
  title: "Lab: capture ADC samples at an exact rate with DMA",
  summary: "Let the ADC run on its own clock at 10,000 samples per second and have a DMA channel, paced by the ADC's data request, fill an array with 2000 readings while the processor waits. Then summarise the capture and measure the ADC's real noise.",
  estimatedMinutes: 50,
  reviewStatus: "draft",
  objectives: [
    "Set the ADC's sample rate with its clock divider and calculate the divider for a wanted rate.",
    "Connect the ADC FIFO to a DMA channel with DREQ pacing and capture a block of samples.",
    "Measure the spread of readings from a steady input and relate it to the ADC's effective number of bits.",
  ],
  prerequisites: ["dma-fundamentals", "adc-light-sensor-lab"],
  blocks: [
    { type: "heading", text: "Lab objective" },
    { type: "paragraph", text: "In the light sensor lab, the processor asked for each sample with adc_read() and the timing between samples depended on the rest of the loop. Signal processing needs samples taken at an exact, steady rate. In this lab the ADC runs by itself at 10,000 samples per second, puts each result into its small FIFO, and asks the DMA to collect it. The processor only starts the capture and looks at the results afterwards." },
    { type: "key-terms", terms: [
      { term: "Sample rate", meaning: "How many samples are taken per second, in samples per second (S/s)." },
      { term: "ADC FIFO", meaning: "A small first-in, first-out queue inside the ADC that holds results until they are read. Eight entries on the RP2350." },
      { term: "Free-running mode", meaning: "The ADC starts conversions by itself at a set interval instead of waiting to be asked." },
      { term: "Spread", meaning: "The difference between the largest and smallest reading in a capture of a steady input: a simple measure of noise." },
      { term: "Aliasing", meaning: "When a signal changes faster than half the sample rate, it shows up in the samples as a false, slower signal." },
    ] },
    { type: "heading", text: "Setting the sample rate" },
    { type: "paragraph", text: "The ADC is clocked at 48 MHz and one conversion takes 96 clock cycles, which is where its top speed of 500,000 samples per second comes from (datasheet section 12.4). In free-running mode its clock divider spaces the conversions out: a new one starts every 1 + div cycles of the 48 MHz clock, and any period under 96 cycles is treated as 96." },
    { type: "equation", expression: "f_s = 48 MHz / (1 + div)", description: "Sample rate of the RP2350 ADC in free-running mode, for 1 + div of at least 96.", inWords: "The sample rate is the 48 MHz ADC clock divided by one more than the divider setting.", variables: [
      { symbol: "f_s", meaning: "sample rate", unit: "samples per second" },
      { symbol: "div", meaning: "the ADC clock divider (integer and fractional parts)", unit: "no unit" },
    ] },
    { type: "reasoning", title: "How to pick the divider", points: [
      { claim: "Find the clock cycles per sample.", explanation: "48,000,000 divided by the wanted rate." },
      { claim: "Subtract one.", explanation: "The ADC waits 1 + div cycles, so div is one less than the cycles per sample." },
      { claim: "Check the limits.", explanation: "1 + div must be at least 96, so rates above 500 kS/s are impossible." },
    ] },
    { type: "worked-example", title: "10 kS/s", problem: "What divider gives 10,000 samples per second, and how long do 2000 samples take?", steps: [
      "Cycles per sample = 48,000,000 / 10,000 = 4800.",
      "div = 4800 - 1 = 4799. This is what the program computes as ADC_CLOCK / SAMPLE_RATE - 1.",
      "2000 samples at 10,000 per second take 2000 / 10,000 = 0.2 s = 200 ms.",
    ], answer: "div = 4799, and the capture lasts 200 ms." },
    { type: "heading", text: "Wiring" },
    { type: "paragraph", text: "Use the LDR divider from the light sensor lab: the LDR from 3V3(OUT) (pin 36) to GP26 (pin 31), and 10 kOhm from GP26 to AGND (pin 33)." },
    { type: "heading", text: "The program" },
    { type: "code", language: "c", filename: "main.c", code: "#include <stdio.h>\n#include \"pico/stdlib.h\"\n#include \"hardware/adc.h\"\n#include \"hardware/dma.h\"\n\n#define LDR_GPIO     26\n#define SAMPLES      2000u\n#define SAMPLE_RATE  10000u          /* samples per second */\n#define ADC_CLOCK    48000000u       /* clk_adc must be 48 MHz */\n\nstatic uint16_t capture[SAMPLES];\n\nint main(void) {\n    stdio_init_all();\n    sleep_ms(2000);\n\n    adc_init();\n    adc_gpio_init(LDR_GPIO);\n    adc_select_input(0);\n    adc_fifo_setup(true,    /* put each result in the FIFO */\n                   true,    /* raise a DMA request when there is data */\n                   1,       /* ... as soon as there is one sample */\n                   false,   /* no error bit in the samples */\n                   false);  /* keep all 12 bits (16-bit transfers) */\n    /* One conversion every (1 + div) ADC clock cycles. */\n    adc_set_clkdiv((float)(ADC_CLOCK / SAMPLE_RATE) - 1.0f);\n\n    int chan = dma_claim_unused_channel(true);\n    dma_channel_config_t cfg = dma_channel_get_default_config((uint)chan);\n    channel_config_set_transfer_data_size(&cfg, DMA_SIZE_16);\n    channel_config_set_read_increment(&cfg, false);  /* always the FIFO */\n    channel_config_set_write_increment(&cfg, true);  /* fill the array */\n    channel_config_set_dreq(&cfg, DREQ_ADC);         /* paced by the ADC */\n\n    while (true) {\n        adc_fifo_drain();\n        dma_channel_configure((uint)chan, &cfg, capture, &adc_hw->fifo,\n                              SAMPLES, true);\n        adc_run(true);                                /* start converting */\n        dma_channel_wait_for_finish_blocking((uint)chan);\n        adc_run(false);\n\n        uint32_t sum = 0;\n        uint16_t lo = 4095, hi = 0;\n        for (uint32_t i = 0; i < SAMPLES; i++) {\n            uint16_t s = capture[i];\n            sum += s;\n            if (s < lo) lo = s;\n            if (s > hi) hi = s;\n        }\n        printf(\"%u samples in %u ms: mean %lu, min %u, max %u, spread %u codes\\n\",\n               (unsigned)SAMPLES, (unsigned)(SAMPLES * 1000u / SAMPLE_RATE),\n               (unsigned long)(sum / SAMPLES), lo, hi, (unsigned)(hi - lo));\n        sleep_ms(500);\n    }\n}\n", caption: "The DMA reads the ADC's FIFO register (read increment off) and fills capture[] (write increment on), one 16-bit transfer each time the ADC raises DREQ_ADC. Built with Pico SDK 2.2.0 for pico2_w with -Wall -Wextra and no warnings." },
    { type: "code", language: "makefile", filename: "CMakeLists.txt", code: "cmake_minimum_required(VERSION 3.13)\ninclude(pico_sdk_import.cmake)\nproject(lab_adcdma C CXX ASM)\npico_sdk_init()\n\nadd_executable(lab_adcdma main.c)\ntarget_compile_options(lab_adcdma PRIVATE -Wall -Wextra)\ntarget_link_libraries(lab_adcdma pico_stdlib hardware_adc hardware_dma)\n\n# printf over the USB cable.\npico_enable_stdio_usb(lab_adcdma 1)\npico_enable_stdio_uart(lab_adcdma 0)\n\npico_add_extra_outputs(lab_adcdma)\n", caption: "Needs both the ADC and DMA libraries." },
    { type: "paragraph", text: "adc_fifo_drain() empties any stale results before each capture, so the first sample in the array is a fresh one. The DMA's transfer count of 2000 is the only thing that stops it, which is why it must match the array's length exactly." },
    { type: "heading", text: "Experiments" },
    { type: "list", style: "numbered", items: [
      "Steady light: keep the LDR still in steady room light and write down the spread for five captures. That spread is mostly the ADC's own noise plus noise on the 3.3 V supply.",
      "Wave a hand slowly over the LDR: the mean follows your hand, and the spread grows because the light changed during the 200 ms capture.",
      "Under mains lighting: in Nepal the mains supply is 50 Hz, so some lamps flicker at 100 Hz. An LDR responds slowly and smooths much of that out, but you may see a larger spread under some lamps than in daylight. Record what you find: it is an observation about your lamp and your LDR.",
    ] },
    { type: "callout", tone: "info", title: "Spread and effective bits", text: "The datasheet gives the RP2350 ADC an effective resolution of 9.2 bits out of 12. Roughly, the bottom 12 - 9.2 = 2.8 bits are noise, so a spread of a few codes up to a few tens of codes on a steady input is normal. Averaging N samples reduces random noise by about the square root of N, which is one reason to capture blocks of samples with DMA." },
    { type: "callout", tone: "warning", title: "Troubleshooting", text: "The program hangs and prints nothing: the DMA never finishes, usually because the ADC is not running or the FIFO's DREQ is not enabled; check adc_run(true) and the second argument of adc_fifo_setup(). All samples are 0 or 4095: the divider is wired wrongly; check it as in the light sensor lab. The spread is huge with nothing moving: check the AGND connection and keep the wires short." },
    { type: "callout", tone: "info", title: "Expected learning outcome", text: "You have built a hardware pipeline (ADC, FIFO, DREQ, DMA, memory) that samples at an exact rate without the processor, and measured the noise floor of a real ADC instead of assuming the 12 bits are all meaningful." },
    { type: "callout", tone: "safety", title: "Safety", text: "Keep all ADC inputs between 0 V and 3.3 V. Never connect anything from the mains to the Pico: observe mains lamps only through the light they give off." },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, ef.tiDataConverters, ef.harrisDigital],
  assessment: {
    title: "Checkpoint: ADC capture with DMA",
    passingPercent: 67,
    questions: [
      { id: "div", type: "numeric", prompt: "What ADC divider gives 48,000 samples per second?", unit: "", answer: 999, relativeTolerance: 0, explanation: "48,000,000 / 48,000 = 1000 cycles per sample, so div = 999." },
      { id: "rate", type: "numeric", prompt: "With div = 47999, what is the sample rate in samples per second?", unit: "S/s", answer: 1000, relativeTolerance: 0, explanation: "48,000,000 / (1 + 47999) = 1000." },
      { id: "dur", type: "numeric", prompt: "How many milliseconds does a capture of 5000 samples take at 25,000 samples per second?", unit: "ms", answer: 200, relativeTolerance: 0, explanation: "5000 / 25000 = 0.2 s = 200 ms." },
      { id: "drain", type: "single-choice", prompt: "Why does the program call adc_fifo_drain() before starting each capture?", options: [
        { id: "a", text: "To remove old results so the array starts with fresh samples" },
        { id: "b", text: "To reset the DMA channel" },
        { id: "c", text: "To turn the ADC off" },
      ], correctOptionId: "a", explanation: "Stale readings from before the capture would otherwise be the first samples copied." },
    ],
  },
};
