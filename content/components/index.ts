import type { ComponentEntry } from "../../src/domain/components/component-schema";
import { aaCell, breadboard, coinCell, jumperWire, pinHeader, relay, tactileSwitch } from "./hardware";
import { spiFlash, timer555, voltageRegulator } from "./integrated";
import { ceramicCapacitor, crystal, electrolyticCapacitor, inductor, potentiometer, resistor } from "./passive";
import { diode, led, mosfet, npnTransistor } from "./semiconductor";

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
];
