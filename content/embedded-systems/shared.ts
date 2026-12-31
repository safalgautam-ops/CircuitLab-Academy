import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref as ec } from "../embedded-c/shared";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the Embedded Systems path. Reuses the Embedded C
 * references and adds the second board in the learner kit, the ESP32-S3.
 */
export const ref = {
  ...ec,
  esp32s3Datasheet: {
    title: "ESP32-S3 Series Datasheet",
    publisher: "Espressif Systems",
    url: "https://www.espressif.com/sites/default/files/documentation/esp32-s3_datasheet_en.pdf",
    kind: "datasheet",
  } satisfies Resource,
  esp32s3Wroom1: {
    title: "ESP32-S3-WROOM-1 and WROOM-1U Datasheet",
    publisher: "Espressif Systems",
    url: "https://www.espressif.com/sites/default/files/documentation/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf",
    kind: "datasheet",
  } satisfies Resource,
  picoSdkGuide: {
    title: "Raspberry Pi Pico-series C/C++ SDK",
    publisher: "Raspberry Pi Ltd",
    url: "https://datasheets.raspberrypi.com/pico/raspberry-pi-pico-c-sdk.pdf",
    kind: "reference",
  } satisfies Resource,
};
