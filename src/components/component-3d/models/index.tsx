"use client";

import type { ComponentType } from "react";
import type { ComponentModel } from "@/domain/components/component-schema";
import type { ModelKind } from "@/domain/components/model-parts";
import { Dip8Model, Soic8Model } from "./ics";
import { AaCellModel, BreadboardModel, CoinCellModel, JumperWireModel, PinHeaderModel, RelayModel, TactileSwitchModel } from "./misc";
import { CeramicCapacitorModel, CrystalModel, ElectrolyticCapacitorModel, InductorModel, PotentiometerModel, ResistorModel } from "./passives";
import { DiodeModel, LedModel, MosfetModel, RegulatorModel, To92Model } from "./semiconductors";

/** One procedural model per model kind. Part ids come from domain/components/model-parts. */
export const models: Record<ModelKind, ComponentType<{ model: ComponentModel }>> = {
  "resistor-axial": ResistorModel,
  "capacitor-ceramic": CeramicCapacitorModel,
  "capacitor-electrolytic": ElectrolyticCapacitorModel,
  "inductor-radial": InductorModel,
  potentiometer: PotentiometerModel,
  "crystal-hc49": CrystalModel,
  "diode-axial": DiodeModel,
  "led-5mm": LedModel,
  "transistor-to92": To92Model,
  "mosfet-to220": MosfetModel,
  "regulator-to220": RegulatorModel,
  "ic-dip8": Dip8Model,
  "flash-soic8": Soic8Model,
  "tactile-switch": TactileSwitchModel,
  relay: RelayModel,
  "battery-aa": AaCellModel,
  "battery-coin": CoinCellModel,
  breadboard: BreadboardModel,
  "jumper-wire": JumperWireModel,
  "pin-header": PinHeaderModel,
};
