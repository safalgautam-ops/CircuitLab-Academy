import type { ComponentEntry } from "../../src/domain/components/component-schema";
import { esp32Devkit, esp32s3Devkit, raspberryPiPico } from "./boards";
import { ldr, oledSsd1306, raspberryPiPico2W, rfidRc522, solderingIron } from "./kit";
import { aaCell, breadboard, coinCell, jumperWire, pinHeader, relay, tactileSwitch } from "./hardware";
import { spiFlash, timer555, voltageRegulator } from "./integrated";
import { ceramicCapacitor, crystal, electrolyticCapacitor, inductor, potentiometer, resistor } from "./passive";
import { diode, led, mosfet, npnTransistor } from "./semiconductor";
import { ch341aProgrammer, logicAnalyzer, multimeter, usbUartAdapter } from "./tools";

/** The component catalog, in display order. */
export const catalog: ComponentEntry[] = [
  resistor,
  ceramicCapacitor,
  electrolyticCapacitor,
  inductor,
  potentiometer,
  crystal,
  diode,
  led,
  npnTransistor,
  mosfet,
  voltageRegulator,
  timer555,
  spiFlash,
  tactileSwitch,
  relay,
  aaCell,
  coinCell,
  breadboard,
  jumperWire,
  pinHeader,
  multimeter,
  usbUartAdapter,
  ch341aProgrammer,
  logicAnalyzer,
  esp32Devkit,
  esp32s3Devkit,
  raspberryPiPico,
  raspberryPiPico2W,
  ldr,
  rfidRc522,
  oledSsd1306,
  solderingIron,
];
