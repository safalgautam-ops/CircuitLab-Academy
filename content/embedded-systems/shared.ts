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
  espIdfWifi: {
    title: "Wi-Fi (ESP-IDF Programming Guide)",
    publisher: "Espressif Systems",
    url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/wifi.html",
    kind: "reference",
  } satisfies Resource,
  espIdfWifiSecurity: {
    title: "Wi-Fi Security (ESP-IDF Programming Guide)",
    publisher: "Espressif Systems",
    url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/wifi-security.html",
    kind: "reference",
  } satisfies Resource,
  espIdfBle: {
    title: "Bluetooth Low Energy (ESP-IDF Programming Guide)",
    publisher: "Espressif Systems",
    url: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/api-guides/ble/get-started/ble-introduction.html",
    kind: "reference",
  } satisfies Resource,
  adafruitBle: {
    title: "Introduction to Bluetooth Low Energy",
    publisher: "Adafruit Learning System",
    url: "https://learn.adafruit.com/introduction-to-bluetooth-low-energy",
    kind: "reference",
  } satisfies Resource,
  openStaxEmWaves: {
    title: "University Physics Volume 2, §16.2 Plane Electromagnetic Waves",
    publisher: "OpenStax, Rice University",
    url: "https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves",
    kind: "textbook",
  } satisfies Resource,
  fccPart15C: {
    title: "47 CFR Part 15 Subpart C: Intentional Radiators",
    publisher: "Electronic Code of Federal Regulations",
    url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-15/subpart-C",
    kind: "standard",
  } satisfies Resource,
};
