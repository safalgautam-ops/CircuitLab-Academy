/**
 * The clickable parts of every procedural 3D model. Each 3D model tags its
 * meshes with these ids, and each catalog entry must explain exactly these
 * parts, so the two can never drift apart (checked in unit tests).
 */
export const modelParts = {
  "resistor-axial": ["body", "band-1", "band-2", "band-multiplier", "band-tolerance", "leads"],
  "capacitor-ceramic": ["coating", "marking", "leads"],
  "capacitor-electrolytic": ["sleeve", "negative-stripe", "vent", "bung", "lead-positive", "lead-negative"],
  "inductor-radial": ["winding", "core", "leads"],
  potentiometer: ["shaft", "bushing", "housing", "pin-1", "pin-wiper", "pin-3"],
  "crystal-hc49": ["can", "marking", "base", "leads"],
  "diode-axial": ["body", "cathode-band", "lead-anode", "lead-cathode"],
  "led-5mm": ["lens", "flat", "reflector-cup", "die", "bond-wire", "post", "lead-anode", "lead-cathode"],
  "transistor-to92": ["body", "flat-face", "pin-emitter", "pin-base", "pin-collector"],
  "mosfet-to220": ["body", "tab", "mounting-hole", "pin-gate", "pin-drain", "pin-source"],
  "regulator-to220": ["body", "tab", "mounting-hole", "pin-input", "pin-ground", "pin-output"],
  "ic-dip8": ["body", "notch", "pin-1-dot", "pin-1", "pin-2", "pin-3", "pin-4", "pin-5", "pin-6", "pin-7", "pin-8"],
  "flash-soic8": ["body", "pin-1-dot", "pin-1", "pin-2", "pin-3", "pin-4", "pin-5", "pin-6", "pin-7", "pin-8"],
  "tactile-switch": ["actuator", "housing", "frame", "legs-a", "legs-b"],
  relay: ["case", "pin-coil-1", "pin-coil-2", "pin-com", "pin-no", "pin-nc"],
  "battery-aa": ["wrapper", "positive-terminal", "negative-terminal"],
  "battery-coin": ["positive-face", "negative-face", "gasket"],
  breadboard: ["terminal-strips", "power-rails", "center-gap", "spring-clips", "labels"],
  "jumper-wire": ["insulation", "housing", "pin"],
  "pin-header": ["carrier", "mating-pins", "solder-tails"],
  multimeter: ["display", "dial", "function-buttons", "jack-com", "jack-v", "jack-ma", "jack-10a", "probe-red", "probe-black", "holster"],
  "usb-uart-adapter": ["pcb", "usb-port", "bridge-chip", "voltage-jumper", "activity-leds", "pin-dtr", "pin-rxd", "pin-txd", "pin-vcc", "pin-cts", "pin-gnd"],
  "ch341a-programmer": ["pcb", "usb-plug", "ch341-chip", "regulator", "mode-jumper", "leds", "zif-socket", "zif-lever", "soic-clip"],
  "logic-analyzer": ["case", "label", "usb-port", "channel-pins", "ground-pin", "probe-leads", "grabbers"],
  "esp32-devkit": ["pcb", "header-pins", "module-shield", "pcb-antenna", "usb-port", "usb-uart-chip", "regulator", "button-en", "button-boot", "power-led"],
  "esp32s3-devkit": ["pcb", "header-pins", "module-shield", "pcb-antenna", "usb-uart-port", "usb-native-port", "usb-uart-chip", "regulator", "button-boot", "button-rst", "rgb-led", "power-led"],
  "rp-pico": ["pcb", "castellated-pins", "rp2040", "flash-chip", "crystal", "usb-port", "bootsel", "user-led", "regulator", "swd-pads"],
  "rp-pico2w": ["pcb", "castellated-pins", "rp2350", "flash-chip", "wireless-shield", "antenna", "usb-port", "bootsel", "user-led", "regulator", "swd-pads"],
  ldr: ["cds-track", "substrate", "electrodes", "leads"],
  "rfid-rc522": ["pcb", "antenna-coil", "mfrc522-chip", "crystal", "power-led", "pin-sda", "pin-sck", "pin-mosi", "pin-miso", "pin-irq", "pin-gnd", "pin-rst", "pin-3v3", "tag"],
  "oled-ssd1306": ["pcb", "glass-panel", "active-area", "fpc-ribbon", "regulator", "address-resistor", "pin-gnd", "pin-vcc", "pin-scl", "pin-sda"],
  "soldering-iron": ["tip", "heater-barrel", "grip", "cable", "stand", "brass-wool"],
} as const satisfies Record<string, readonly string[]>;

export type ModelKind = keyof typeof modelParts;
export type ModelPart<K extends ModelKind> = (typeof modelParts)[K][number];

export const modelKinds = Object.keys(modelParts) as ModelKind[];
