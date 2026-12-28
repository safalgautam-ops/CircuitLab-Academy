"use client";

import { useMemo } from "react";
import type { ComponentModel } from "@/domain/components/component-schema";
import { Board, Chip, ChipLeads, HeaderUnder, MicroUsb, Passives, PCB_T, PcbAntenna, ShieldCan, silkText, SmdButton, SmdLed } from "../board-parts";
import { BoxInstances, GoldMaterial, MouldMaterial, type V3 } from "../kit";
import { Part } from "../part";

const PITCH = 2.54;
/** Boards stand on their header pins: pins reach y = 0, the board top sits here. */
const TOP = 10.6;
const BOTTOM = TOP - PCB_T;

function pinLabels(ctx: CanvasRenderingContext2D, w: number, boardW: number, labels: string[], zMm: number, x0Mm: number) {
  labels.forEach((label, i) => silkText(ctx, w, boardW, label, x0Mm - i * PITCH, zMm, 0.95, -Math.PI / 2));
}

/* ---------- ESP32-DevKitC V4 ---------- */

const devkitcJ2 = ["3V3", "EN", "VP", "VN", "IO34", "IO35", "IO32", "IO33", "IO25", "IO26", "IO27", "IO14", "IO12", "GND", "IO13", "D2", "D3", "CMD", "5V"];
const devkitcJ3 = ["GND", "IO23", "IO22", "TX", "RX", "IO21", "GND", "IO19", "IO18", "IO5", "IO17", "IO16", "IO4", "IO0", "IO2", "IO15", "D1", "D0", "CLK"];

export function Esp32DevkitModel({ model }: { model: ComponentModel }) {
  const W = 54.4;
  const D = 27.9;
  const rowZ = 11.43;
  const first = ((devkitcJ2.length - 1) / 2) * PITCH;
  const passives = useMemo<V3[]>(() => [[-12, TOP, 2], [-10, TOP, -3], [-6, TOP, 6], [-4, TOP, -6], [-2, TOP, 3], [0, TOP, -4], [2, TOP, 6], [4, TOP, -2]], []);
  return (
    <group>
      <Part id="pcb">
        <Board
          size={[W, D]}
          top={TOP}
          color={model.tint ?? "#17181b"}
          silk={(ctx, w) => {
            pinLabels(ctx, w, W, devkitcJ2, rowZ - 2.4, first);
            pinLabels(ctx, w, W, devkitcJ3, -rowZ + 2.4, first);
            silkText(ctx, w, W, "ESP32-DevKitC V4", -8, 0, 1.6);
            silkText(ctx, w, W, "EN", -24.5, 8.6, 1.2);
            silkText(ctx, w, W, "BOOT", -24.5, -8.6, 1.2);
          }}
        />
      </Part>
      <Part id="header-pins">
        <HeaderUnder count={19} z={rowZ} boardBottom={BOTTOM} />
        <HeaderUnder count={19} z={-rowZ} boardBottom={BOTTOM} />
      </Part>
      <Part id="module-shield">
        <mesh position={[18.4, TOP + 0.4, 0]} castShadow>
          <boxGeometry args={[25.5, 0.8, 18]} />
          <meshPhysicalMaterial color="#1d3b2a" roughness={0.45} clearcoat={0.4} />
        </mesh>
        <ShieldCan size={[17.6, 2.4, 15.8]} position={[14.6, TOP + 0.8, 0]} marking={model.marking?.split("\n") ?? ["ESP32-WROOM-32E"]} />
      </Part>
      <Part id="pcb-antenna">
        <PcbAntenna size={[6.6, 18]} position={[28, TOP, 0]} color="#1d3b2a" />
      </Part>
      <Part id="usb-port">
        <MicroUsb position={[-24.6, TOP, 0]} />
      </Part>
      <Part id="usb-uart-chip">
        <Chip size={[5, 0.9, 5]} position={[-14, TOP, 0]} marking={["USB-UART"]} />
      </Part>
      <Part id="regulator">
        <Chip size={[6.5, 1.6, 3.5]} position={[-16, TOP, -8.2]} marking={["3V3", "LDO"]} dot={false} />
        <ChipLeads count={3} pitch={2.3} span={0} position={[-16, TOP + 0.1, -10.6]} side="one" />
      </Part>
      <Part id="button-en">
        <SmdButton position={[-22, TOP, 8.4]} />
      </Part>
      <Part id="button-boot">
        <SmdButton position={[-22, TOP, -8.4]} />
      </Part>
      <Part id="power-led">
        <SmdLed position={[-6, TOP, -8.5]} color="#ff3b30" />
      </Part>
      <Passives positions={passives} />
    </group>
  );
}

/* ---------- ESP32-S3-DevKitC-1 v1.1 ---------- */

const s3J1 = ["3V3", "3V3", "RST", "4", "5", "6", "7", "15", "16", "17", "18", "8", "3", "46", "9", "10", "11", "12", "13", "14", "5V", "G"];
const s3J3 = ["G", "TX", "RX", "1", "2", "42", "41", "40", "39", "38", "37", "36", "35", "0", "45", "48", "47", "21", "20", "19", "G", "G"];

export function Esp32S3DevkitModel({ model }: { model: ComponentModel }) {
  const W = 62.7;
  const D = 25.4;
  const rowZ = 11.43;
  const first = ((s3J1.length - 1) / 2) * PITCH;
  const passives = useMemo<V3[]>(() => [[-14, TOP, 3], [-12, TOP, -3], [-9, TOP, 6], [-7, TOP, -6], [-4, TOP, 2], [-2, TOP, -4], [0, TOP, 6], [1, TOP, -1]], []);
  return (
    <group>
      <Part id="pcb">
        <Board
          size={[W, D]}
          top={TOP}
          color={model.tint ?? "#17181b"}
          silk={(ctx, w) => {
            pinLabels(ctx, w, W, s3J1, rowZ - 2.3, first);
            pinLabels(ctx, w, W, s3J3, -rowZ + 2.3, first);
            silkText(ctx, w, W, "ESP32-S3-DevKitC-1", -6, 0, 1.5);
            silkText(ctx, w, W, "UART", -22.5, 7.3, 1.1);
            silkText(ctx, w, W, "USB", -22.5, -7.3, 1.1);
            silkText(ctx, w, W, "BOOT", -17, 7.6, 1.1);
            silkText(ctx, w, W, "RST", -17, -7.6, 1.1);
          }}
        />
      </Part>
      <Part id="header-pins">
        <HeaderUnder count={22} z={rowZ} boardBottom={BOTTOM} />
        <HeaderUnder count={22} z={-rowZ} boardBottom={BOTTOM} />
      </Part>
      <Part id="module-shield">
        <mesh position={[19.6, TOP + 0.4, 0]} castShadow>
          <boxGeometry args={[25.5, 0.8, 18]} />
          <meshPhysicalMaterial color="#1d3b2a" roughness={0.45} clearcoat={0.4} />
        </mesh>
        <ShieldCan size={[17.6, 2.4, 15.8]} position={[15.8, TOP + 0.8, 0]} marking={model.marking?.split("\n") ?? ["ESP32-S3-WROOM-1"]} />
      </Part>
      <Part id="pcb-antenna">
        <PcbAntenna size={[6.6, 18]} position={[29.2, TOP, 0]} color="#1d3b2a" />
      </Part>
      <Part id="usb-uart-port">
        <MicroUsb position={[-28.2, TOP, 4.6]} />
      </Part>
      <Part id="usb-native-port">
        <MicroUsb position={[-28.2, TOP, -4.6]} />
      </Part>
      <Part id="usb-uart-chip">
        <Chip size={[4, 0.9, 4]} position={[-19, TOP, 1]} marking={["USB-UART"]} />
      </Part>
      <Part id="regulator">
        <Chip size={[6.5, 1.6, 3.5]} position={[-10, TOP, -7.8]} marking={["3V3", "LDO"]} dot={false} />
      </Part>
      <Part id="button-boot">
        <SmdButton position={[-23, TOP, 9.6]} />
      </Part>
      <Part id="button-rst">
        <SmdButton position={[-23, TOP, -9.6]} />
      </Part>
      <Part id="rgb-led">
        <mesh position={[4, TOP + 0.75, 6.5]} castShadow>
          <boxGeometry args={[5, 1.5, 5]} />
          <meshPhysicalMaterial color="#f4f4f4" roughness={0.2} transmission={0.3} emissive="#3fa9ff" emissiveIntensity={0.5} />
        </mesh>
      </Part>
      <Part id="power-led">
        <SmdLed position={[-14, TOP, -9]} color="#ff3b30" />
      </Part>
      <Passives positions={passives} />
    </group>
  );
}

/* ---------- Raspberry Pi Pico ---------- */

export function PicoModel({ model }: { model: ComponentModel }) {
  const W = 51;
  const D = 21;
  const top = PCB_T;
  const rowZ = 8.89;
  const xs = useMemo(() => Array.from({ length: 20 }, (_, i) => -((19 / 2) * PITCH) + i * PITCH), []);
  const pads = useMemo<V3[]>(() => xs.flatMap((x) => [[x, top + 0.02, D / 2 - 1.1] as V3, [x, top + 0.02, -D / 2 + 1.1] as V3]), [xs, top]);
  const castellations = useMemo<V3[]>(() => xs.flatMap((x) => [[x, top / 2, D / 2] as V3, [x, top / 2, -D / 2] as V3]), [xs, top]);
  const passives = useMemo<V3[]>(() => [[-10, top, 3.5], [-8, top, -4], [-3, top, 5], [4, top, -5], [6, top, 5], [8, top, -3], [10, top, 4], [-14, top, -2]], [top]);
  return (
    <group>
      <Part id="pcb">
        <Board
          size={[W, D]}
          top={top}
          color={model.tint ?? "#1b6a3a"}
          radius={0.6}
          silk={(ctx, w) => {
            silkText(ctx, w, W, "Raspberry Pi Pico", 8, 0, 1.6);
            silkText(ctx, w, W, "1", -24.2, 6.4, 1.1);
            silkText(ctx, w, W, "40", -24.2, -6.4, 1.1);
            silkText(ctx, w, W, "BOOTSEL", -14, -5.2, 0.9);
            silkText(ctx, w, W, "LED", -20, 6.4, 0.9);
            silkText(ctx, w, W, "DEBUG", 21.4, 0, 0.9, -Math.PI / 2);
          }}
        />
      </Part>
      <Part id="castellated-pins">
        <BoxInstances positions={pads} size={[1.6, 0.05, 2.2]}>
          <GoldMaterial />
        </BoxInstances>
        {castellations.map((p, i) => (
          <mesh key={i} position={p}>
            <cylinderGeometry args={[0.55, 0.55, top + 0.06, 16, 1, true]} />
            <meshStandardMaterial color="#e2b65a" metalness={1} roughness={0.25} side={2} />
          </mesh>
        ))}
        {xs.flatMap((x) =>
          [rowZ, -rowZ].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, top + 0.04, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.5, 0.85, 20]} />
              <meshStandardMaterial color="#e2b65a" metalness={1} roughness={0.25} polygonOffset polygonOffsetFactor={-2} />
            </mesh>
          )),
        )}
      </Part>
      <Part id="rp2040">
        <Chip size={[7, 0.9, 7]} position={[2, top, 0]} marking={["RP2-B2", "RP2040"]} />
      </Part>
      <Part id="flash-chip">
        <Chip size={[3, 0.55, 2]} position={[-6, top, 3]} marking={["25Q16JV"]} />
      </Part>
      <Part id="crystal">
        <group position={[-5, top, -3.5]}>
          <mesh position={[0, 0.4, 0]} castShadow>
            <boxGeometry args={[3.2, 0.8, 2.5]} />
            <meshStandardMaterial color="#cfd2d6" metalness={1} roughness={0.3} />
          </mesh>
        </group>
      </Part>
      <Part id="usb-port">
        <MicroUsb position={[-22.6, top, 0]} />
      </Part>
      <Part id="bootsel">
        <group position={[-14, top, -2]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[3.5, 1.8, 3.5]} />
            <meshStandardMaterial color="#c9ccd1" metalness={1} roughness={0.35} />
          </mesh>
          <mesh position={[0, 2.2, 0]} castShadow>
            <cylinderGeometry args={[1.2, 1.2, 0.9, 24]} />
            <MouldMaterial color="#f2f2ee" roughness={0.5} />
          </mesh>
        </group>
      </Part>
      <Part id="user-led">
        <SmdLed position={[-19.5, top, 4.4]} color="#3ddc5a" />
      </Part>
      <Part id="regulator">
        <Chip size={[2.5, 0.8, 2.5]} position={[12, top, -4.5]} marking={["SMPS"]} />
        <mesh position={[16, top + 0.9, -4.5]} castShadow>
          <boxGeometry args={[3, 1.8, 3]} />
          <meshStandardMaterial color="#3a3836" roughness={0.75} />
        </mesh>
      </Part>
      <Part id="swd-pads">
        {[-PITCH, 0, PITCH].map((z) => (
          <mesh key={z} position={[23.4, top + 0.04, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.5, 0.95, 20]} />
            <meshStandardMaterial color="#e2b65a" metalness={1} roughness={0.25} polygonOffset polygonOffsetFactor={-2} />
          </mesh>
        ))}
      </Part>
      <Passives positions={passives} />
    </group>
  );
}

/* ---------- Raspberry Pi Pico 2 W ---------- */

export function Pico2WModel({ model }: { model: ComponentModel }) {
  const W = 51;
  const D = 21;
  const top = PCB_T;
  const rowZ = 8.89;
  const xs = useMemo(() => Array.from({ length: 20 }, (_, i) => -((19 / 2) * PITCH) + i * PITCH), []);
  const pads = useMemo<V3[]>(() => xs.flatMap((x) => [[x, top + 0.02, D / 2 - 1.1] as V3, [x, top + 0.02, -D / 2 + 1.1] as V3]), [xs, top]);
  const castellations = useMemo<V3[]>(() => xs.flatMap((x) => [[x, top / 2, D / 2] as V3, [x, top / 2, -D / 2] as V3]), [xs, top]);
  const passives = useMemo<V3[]>(() => [[-11, top, 3.5], [-9, top, -4.5], [-4, top, 5], [3, top, -5.5], [6, top, 5.5], [-15, top, 4]], [top]);
  return (
    <group>
      <Part id="pcb">
        <Board
          size={[W, D]}
          top={top}
          color={model.tint ?? "#1b6a3a"}
          radius={0.6}
          silk={(ctx, w) => {
            silkText(ctx, w, W, "Raspberry Pi Pico 2 W", 2, 7.4, 1.3);
            silkText(ctx, w, W, "1", -24.2, 6.4, 1.1);
            silkText(ctx, w, W, "40", -24.2, -6.4, 1.1);
            silkText(ctx, w, W, "BOOTSEL", -14, -5.6, 0.9);
            silkText(ctx, w, W, "DEBUG", 6.2, -3.6, 0.8);
          }}
        />
      </Part>
      <Part id="castellated-pins">
        <BoxInstances positions={pads} size={[1.6, 0.05, 2.2]}>
          <GoldMaterial />
        </BoxInstances>
        {castellations.map((p, i) => (
          <mesh key={i} position={p}>
            <cylinderGeometry args={[0.55, 0.55, top + 0.06, 16, 1, true]} />
            <meshStandardMaterial color="#e2b65a" metalness={1} roughness={0.25} side={2} />
          </mesh>
        ))}
        {xs.flatMap((x) =>
          [rowZ, -rowZ].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, top + 0.04, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.5, 0.85, 20]} />
              <meshStandardMaterial color="#e2b65a" metalness={1} roughness={0.25} polygonOffset polygonOffsetFactor={-2} />
            </mesh>
          )),
        )}
      </Part>
      <Part id="rp2350">
        <Chip size={[7, 0.9, 7]} position={[-1, top, 0]} marking={["RP2350A", "RP2350"]} />
      </Part>
      <Part id="flash-chip">
        <Chip size={[3, 0.55, 2]} position={[-9, top, 1.5]} marking={["4MB"]} />
      </Part>
      <Part id="wireless-shield">
        <ShieldCan size={[8, 1.4, 8]} position={[13, top, 0]} marking={["CYW43439"]} />
      </Part>
      <Part id="antenna">
        {/* Keep-out area at the far edge: no copper, nothing placed over it. */}
        <mesh position={[22.6, top + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.4, D - 4]} />
          <meshStandardMaterial color="#5f9f6e" roughness={0.6} polygonOffset polygonOffsetFactor={-1} />
        </mesh>
        <mesh position={[22.8, top + 0.45, 0]} castShadow>
          <boxGeometry args={[1.6, 0.9, 3.2]} />
          <meshStandardMaterial color="#efece4" roughness={0.5} />
        </mesh>
      </Part>
      <Part id="usb-port">
        <MicroUsb position={[-22.6, top, 0]} />
      </Part>
      <Part id="bootsel">
        <group position={[-14, top, -2.2]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[3.5, 1.8, 3.5]} />
            <meshStandardMaterial color="#c9ccd1" metalness={1} roughness={0.35} />
          </mesh>
          <mesh position={[0, 2.2, 0]} castShadow>
            <cylinderGeometry args={[1.2, 1.2, 0.9, 24]} />
            <MouldMaterial color="#f2f2ee" roughness={0.5} />
          </mesh>
        </group>
      </Part>
      <Part id="user-led">
        <SmdLed position={[-19.5, top, 4.4]} color="#3ddc5a" />
      </Part>
      <Part id="regulator">
        <Chip size={[2.5, 0.8, 2.5]} position={[4.5, top, 4.6]} marking={["SMPS"]} />
        <mesh position={[8, top + 0.9, 5.2]} castShadow>
          <boxGeometry args={[3, 1.8, 3]} />
          <meshStandardMaterial color="#3a3836" roughness={0.75} />
        </mesh>
      </Part>
      <Part id="swd-pads">
        {[-PITCH, 0, PITCH].map((x) => (
          <mesh key={x} position={[6.2 + x, top + 0.04, -1.6]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.5, 0.95, 20]} />
            <meshStandardMaterial color="#e2b65a" metalness={1} roughness={0.25} polygonOffset polygonOffsetFactor={-2} />
          </mesh>
        ))}
      </Part>
      <Passives positions={passives} />
    </group>
  );
}
