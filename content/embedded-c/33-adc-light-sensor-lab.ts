import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs as ef } from "../electronics-foundations/shared";
import { ref } from "./shared";

export const adcLightSensorLab: LessonContent = {
  slug: "adc-light-sensor-lab",
  title: "Lab: read a light sensor with the ADC and build a night light",
  summary: "Wire the kit's LDR into a voltage divider, read it with the RP2350's 12-bit ADC, convert the reading to volts and ohms, print it over USB, read the chip's temperature sensor, and drive the LED's brightness with PWM from the light level.",
  estimatedMinutes: 60,
  reviewStatus: "draft",
  objectives: [
    "Convert a raw ADC code to a voltage, and a divider voltage to the sensor's resistance.",
    "Configure the RP2350 ADC and temperature sensor with the Pico SDK and print results over USB serial.",
    "Combine an input (ADC) with an output (PWM) and judge how accurate the measurement really is.",
  ],
  prerequisites: ["pwm-on-the-rp2350", "adc-and-dac", "voltage-and-current-dividers"],
  blocks: [
    { type: "heading", text: "Lab objective" },
    { type: "paragraph", text: "So far the Pico has only seen the world as 0 or 1. The analogue-to-digital converter (ADC) measures a voltage as a number. In this lab you use it to read the light falling on the kit's light-dependent resistor (LDR), and make the LED glow brighter as the room gets darker: a night light. Along the way you will turn raw numbers into volts and ohms, and find out how much those numbers can be trusted." },
    { type: "key-terms", terms: [
      { term: "ADC", meaning: "Analogue-to-digital converter: measures a voltage and returns it as a number (a code)." },
      { term: "Resolution", meaning: "The number of bits in the result. 12 bits gives codes 0 to 4095." },
      { term: "Reference voltage (VREF)", meaning: "The voltage that corresponds to full scale. On the Pico 2 W it is the ADC_VREF pin, about 3.3 V." },
      { term: "ENOB", meaning: "Effective number of bits: how many bits are really useful once noise and errors are counted. 9.2 for the RP2350 ADC." },
      { term: "LDR", meaning: "Light-dependent resistor: its resistance falls as light increases." },
      { term: "USB serial", meaning: "A virtual serial port over the USB cable. On Linux it appears as /dev/ttyACM0." },
    ] },
    { type: "heading", text: "The RP2350 ADC" },
    { type: "paragraph", text: "The RP2350 has one 12-bit successive-approximation ADC that can take 500,000 samples per second from its own 48 MHz clock (datasheet section 12.4). On the Pico 2 W's RP2350A it has five inputs: ADC0 to ADC3 on GPIO 26 to 29, and channel 4 connected to an internal temperature sensor. GPIO 29 is used inside the Pico 2 W to measure the supply voltage and for the wireless chip, so the lab uses ADC0 on GP26." },
    { type: "paragraph", text: "The ADC has no reference of its own: it measures relative to its supply, ADC_VREF. The Pico 2 W datasheet (section 3.3) explains that ADC_VREF is the 3.3 V supply passed through a 201 Ohm and 2.2 microfarad filter. The ADC's own current through that resistor drops about 30 mV, so readings carry a small offset, and noise on the supply appears in the readings. The datasheet suggests averaging several samples, or fitting an external 3.0 V reference, when accuracy matters." },
    { type: "equation", expression: "V_in = code × V_REF / 4096", description: "Converting a 12-bit ADC code to the input voltage.", inWords: "The input voltage is the code's share of the 4096 possible codes, times the reference voltage.", variables: [
      { symbol: "V_in", meaning: "voltage at the ADC pin", unit: "volt (V)" },
      { symbol: "code", meaning: "the ADC result, 0 to 4095", unit: "no unit" },
      { symbol: "V_REF", meaning: "the ADC reference, about 3.3 V on the Pico 2 W", unit: "volt (V)" },
    ] },
    { type: "equation", expression: "R_LDR = R_fixed × (V_REF − V_in) / V_in", description: "The LDR's resistance from the divider voltage, with the LDR between V_REF and the pin and R_fixed from the pin to ground.", inWords: "The LDR's resistance is the fixed resistor's value times the ratio of the voltage across the LDR to the voltage across the fixed resistor.", variables: [
      { symbol: "R_LDR", meaning: "the LDR's resistance", unit: "ohm" },
      { symbol: "R_fixed", meaning: "the fixed divider resistor, 10 kOhm here", unit: "ohm" },
      { symbol: "V_in", meaning: "voltage measured at the ADC pin", unit: "volt (V)" },
    ] },
    { type: "heading", text: "Wiring" },
    { type: "table", caption: "LDR divider on ADC0, plus the LED from earlier labs", headers: ["From", "To", "Notes"], rows: [
      ["3V3(OUT) (physical pin 36)", "One leg of the LDR", "An LDR has no polarity"],
      ["Other leg of the LDR", "GP26 / ADC0 (physical pin 31)", "The divider's middle point"],
      ["GP26 (pin 31)", "10 kOhm resistor, other end to AGND (pin 33)", "AGND is the ADC's quiet ground"],
      ["GP15 (pin 20)", "330 Ohm resistor, then LED anode", "LED cathode to GND (pin 18)"],
    ] },
    { type: "paragraph", text: "More light lowers the LDR's resistance, so more of the 3.3 V appears across the 10 kOhm resistor and the reading rises. The kit's component page quotes, for one example part, about 200 kOhm in the dark and about 10 kOhm at 10 lux, with large part-to-part variation, so 10 kOhm puts the middle of the range near room lighting. The datasheet says the ADC's effective input impedance is over 100 kOhm even at full speed, so a 10 kOhm divider is not loaded much." },
    { type: "heading", text: "The program" },
    { type: "code", language: "c", filename: "main.c", code: "#include <stdio.h>\n#include \"pico/stdlib.h\"\n#include \"hardware/adc.h\"\n#include \"hardware/pwm.h\"\n\n#define LDR_GPIO     26          /* ADC0 is on GPIO 26 (physical pin 31) */\n#define LDR_ADC      0\n#define TEMP_ADC     4           /* internal temperature sensor channel */\n#define LED_PIN      15\n#define WRAP         999u\n#define VREF         3.3f        /* ADC_VREF on the Pico 2 W: nominally 3.3 V */\n#define R_FIXED      10000.0f    /* the fixed divider resistor, in ohms */\n#define FULL_SCALE   4096.0f     /* 12-bit ADC: codes 0 to 4095 */\n\nstatic float read_volts(uint input) {\n    adc_select_input(input);\n    uint16_t raw = adc_read();              /* one conversion, about 2 us */\n    return (float)raw * VREF / FULL_SCALE;\n}\n\nint main(void) {\n    stdio_init_all();                       /* printf goes to USB serial */\n\n    adc_init();\n    adc_gpio_init(LDR_GPIO);                /* make GPIO 26 an analogue input */\n    adc_set_temp_sensor_enabled(true);\n\n    gpio_set_function(LED_PIN, GPIO_FUNC_PWM);\n    uint slice = pwm_gpio_to_slice_num(LED_PIN);\n    pwm_config cfg = pwm_get_default_config();\n    pwm_config_set_clkdiv(&cfg, 150.0f);\n    pwm_config_set_wrap(&cfg, WRAP);\n    pwm_init(slice, &cfg, true);\n\n    while (true) {\n        float v = read_volts(LDR_ADC);\n        /* LDR from 3.3 V to the pin, R_FIXED from the pin to ground:\n           v = VREF * R_FIXED / (R_LDR + R_FIXED), so solve for R_LDR. */\n        float r_ldr = (v > 0.01f) ? R_FIXED * (VREF - v) / v : 1e9f;\n\n        /* Night light: the darker it is (lower v), the brighter the LED. */\n        float dark = 1.0f - v / VREF;\n        pwm_set_gpio_level(LED_PIN, (uint16_t)(dark * (float)(WRAP + 1u)));\n\n        /* Datasheet formula (section 12.4.6); needs calibration to be exact. */\n        float t = 27.0f - (read_volts(TEMP_ADC) - 0.706f) / 0.001721f;\n\n        printf(\"LDR: %.3f V  R_ldr = %.0f ohm  LED = %3.0f %%  chip = %.1f C\\n\",\n               (double)v, (double)r_ldr, (double)(dark * 100.0f), (double)t);\n        sleep_ms(250);\n    }\n}\n", caption: "Built with Pico SDK 2.2.0 for pico2_w with -Wall -Wextra and no warnings. The values are cast to double for printf because C passes float arguments to variadic functions as double anyway; the casts make that conversion visible (GCC's -Wdouble-promotion option warns about the hidden version)." },
    { type: "code", language: "makefile", filename: "CMakeLists.txt", code: "cmake_minimum_required(VERSION 3.13)\ninclude(pico_sdk_import.cmake)\nproject(lab_adc C CXX ASM)\npico_sdk_init()\n\nadd_executable(lab_adc main.c)\ntarget_compile_options(lab_adc PRIVATE -Wall -Wextra)\ntarget_link_libraries(lab_adc pico_stdlib hardware_adc hardware_pwm)\n\n# printf over the USB cable, not the UART pins.\npico_enable_stdio_usb(lab_adc 1)\npico_enable_stdio_uart(lab_adc 0)\n\npico_add_extra_outputs(lab_adc)\n", caption: "pico_enable_stdio_usb sends printf output over the USB cable. It needs the SDK's TinyUSB submodule, fetched by git submodule update --init." },
    { type: "heading", text: "Build, load and watch" },
    { type: "code", language: "bash", filename: "terminal", code: "cmake -S . -B build -DPICO_BOARD=pico2_w -DPICO_SDK_PATH=$HOME/pico/pico-sdk\ncmake --build build\n# Hold BOOTSEL, plug in, copy build/lab_adc.uf2 to the RP2350 drive.\n\n# Serial ports belong to the uucp group on Arch Linux. Join it once,\n# then log out and back in:\nsudo usermod -aG uucp $USER\n\n# Watch the output (install tio with: sudo pacman -S tio)\ntio /dev/ttyACM0\n", caption: "Press Ctrl+T then Q to leave tio." },
    { type: "paragraph", text: "Four lines a second appear, each giving the divider voltage, the LDR resistance worked out from it, the LED brightness and the chip temperature. Cover the LDR with a finger: the voltage falls, the resistance rises, and the LED gets brighter. Shine a phone torch on it and the opposite happens. Your numbers depend on your LDR and your room, so write down a few readings in different light; they are your measurements, not a simulation." },
    { type: "reasoning", title: "How to go from a code to a resistance", points: [
      { claim: "Turn the code into volts first.", explanation: "Multiply by V_REF and divide by 4096." },
      { claim: "Then use the divider equation.", explanation: "The LDR carries V_REF - V_in, the fixed resistor carries V_in, and the same current flows through both." },
      { claim: "Check the answer makes sense.", explanation: "A reading at mid-scale means the two resistances are equal." },
    ] },
    { type: "worked-example", title: "A reading in dim light", problem: "The ADC returns 1024 with V_REF = 3.3 V and R_fixed = 10 kOhm. What is the pin voltage and the LDR's resistance?", steps: [
      "V_in = 1024 x 3.3 / 4096 = 0.825 V.",
      "Voltage across the LDR = 3.3 - 0.825 = 2.475 V.",
      "R_LDR = 10000 x 2.475 / 0.825 = 30000 Ohm.",
      "Sense check: the LDR has three times the voltage of the fixed resistor, so three times its resistance.",
    ], answer: "0.825 V at the pin and an LDR resistance of 30 kOhm, consistent with a dim room." },
    { type: "heading", text: "How much can you trust it?" },
    { type: "list", style: "bullet", items: [
      "Noise: with 9.2 effective bits, the last two or three bits of each 12-bit reading wobble. Averaging 16 readings reduces random noise by a factor of about 4.",
      "Reference: V_REF is the filtered 3.3 V supply with a roughly 30 mV offset, so absolute voltages are good to a few percent, not to the last millivolt.",
      "Sensor: LDRs vary by 50 % or more between parts and respond slowly. Use them to detect light and dark, not to measure lux.",
      "Temperature: the datasheet formula assumes a typical 0.706 V at 27 C and -1.721 mV per degree, and warns that devices vary. It reads the chip's own temperature, which runs above room temperature.",
    ] },
    { type: "callout", tone: "warning", title: "Troubleshooting", text: "No /dev/ttyACM0: check the program built with pico_enable_stdio_usb and that you are using a data cable; run ls /dev/ttyACM* after plugging in. Permission denied: you have not joined the uucp group, or have not logged in again. The voltage stays at 0 or 3.3 V whatever the light: one side of the divider is not connected; check the LDR goes to 3V3(OUT) and the resistor to AGND. LED never changes: check the PWM wiring on GP15 from the PWM lesson." },
    { type: "callout", tone: "info", title: "Expected learning outcome", text: "You have measured a real analogue quantity, converted it through two equations to a physical value, and closed the loop to an output. You also know the measurement's limits, which matters as much as the number itself." },
    { type: "callout", tone: "safety", title: "Safety", text: "Never put more than 3.3 V on an ADC pin: the RP2350's analogue inputs are not 5 V tolerant. Power the divider from the Pico's own 3V3(OUT) pin, as shown, so it can never exceed the reference." },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, ef.tiDataConverters, ef.seriesParallel, { title: "Raspberry Pi Pico-series C/C++ SDK", publisher: "Raspberry Pi Ltd", url: "https://datasheets.raspberrypi.com/pico/raspberry-pi-pico-c-sdk.pdf", kind: "reference" }],
  assessment: {
    title: "Checkpoint: ADC lab",
    passingPercent: 67,
    questions: [
      { id: "volts", type: "numeric", prompt: "A 12-bit ADC with V_REF = 3.3 V returns 3072. What is the input voltage?", unit: "V", answer: 2.475, relativeTolerance: 0.005, explanation: "3072 x 3.3 / 4096 = 2.475 V." },
      { id: "ohms", type: "numeric", prompt: "With R_fixed = 10 kOhm to ground and the LDR to 3.3 V, the pin reads 2.2 V. What is R_LDR in kOhm?", unit: "kOhm", answer: 5, relativeTolerance: 0.01, explanation: "R_LDR = 10 x (3.3 - 2.2) / 2.2 = 10 x 1.1 / 2.2 = 5 kOhm." },
      { id: "temp", type: "numeric", prompt: "The temperature sensor channel reads 0.689 V. Using the datasheet formula, what is the temperature in degrees C, to one decimal place?", unit: "C", answer: 36.9, relativeTolerance: 0.01, explanation: "27 - (0.689 - 0.706) / 0.001721 = 27 + 0.017 / 0.001721 = 27 + 9.88 = 36.9 C." },
      { id: "gpio29", type: "single-choice", prompt: "Why does the lab use ADC0 on GP26 rather than ADC3?", options: [
        { id: "a", text: "On the Pico 2 W, GPIO 29 (ADC3) is used on the board to measure the supply and for the wireless chip" },
        { id: "b", text: "ADC3 is not a real channel" },
        { id: "c", text: "GP26 is faster" },
      ], correctOptionId: "a", explanation: "The Pico 2 W datasheet lists GPIO 29 as the wireless SPI clock and the VSYS/3 measurement input." },
    ],
  },
};
