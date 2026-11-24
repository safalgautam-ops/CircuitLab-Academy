"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import type { ComponentModel } from "@/domain/components/component-schema";
import { Board, Chip, PCB_T, silkText, SmdLed } from "../board-parts";
import { BoxInstances, GoldMaterial, MouldMaterial, PlatedMaterial, useMarking, Wire, type V3 } from "../kit";
import { Part } from "../part";

/** Serpentine path across a disc, in canvas coordinates. */
function serpentine(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rows = 7;
  const margin = w * 0.2;
  ctx.beginPath();
  for (let i = 0; i < rows; i++) {
    const y = h * 0.2 + (i * h * 0.6) / (rows - 1);
    const [x1, x2] = i % 2 === 0 ? [margin, w - margin] : [w - margin, margin];
    if (i === 0) ctx.moveTo(x1, y);
    else ctx.lineTo(x1, y);
    ctx.lineTo(x2, y);
  }
  ctx.stroke();
}

/* ---------- Light-dependent resistor (5 mm CdS photocell) ---------- */

export function LdrModel() {
  const y0 = 12;
  const r = 2.6;
  const track = useMarking({
    lines: [],
    width: 512,
    height: 512,
    draw: (ctx, w, h) => {
      ctx.strokeStyle = "#c2461b";
      ctx.lineWidth = h * 0.045;
      ctx.lineJoin = "round";
      serpentine(ctx, w, h);
    },
  });
  const electrodes = useMarking({
    lines: [],
    width: 512,
    height: 512,
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#cfd3d8";
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, w * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "#000";
      ctx.lineWidth = h * 0.06;
      ctx.lineJoin = "round";
      serpentine(ctx, w, h);
      ctx.globalCompositeOperation = "source-over";
    },
  });
  return (
    // Tilted so the light-sensitive face looks towards the viewer.
    <group rotation={[0.85, 0, 0]}>
      <Part id="substrate">
        <mesh position={[0, y0, 0]} castShadow>
          <cylinderGeometry args={[r, r, 1.6, 48]} />
          <meshStandardMaterial color="#efe9dc" roughness={0.7} />
        </mesh>
        {/* Clear protective coating over the top face. */}
        <mesh position={[0, y0 + 0.9, 0]}>
          <cylinderGeometry args={[r, r, 0.2, 48]} />
          <meshPhysicalMaterial color="#ffffff" transparent opacity={0.12} roughness={0.05} clearcoat={1} depthWrite={false} />
        </mesh>
      </Part>
      <Part id="cds-track">
        <mesh position={[0, y0 + 0.81, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[r * 0.98, 48]} />
          <meshStandardMaterial map={track ?? undefined} transparent roughness={0.6} polygonOffset polygonOffsetFactor={-1} />
        </mesh>
      </Part>
      <Part id="electrodes">
        <mesh position={[0, y0 + 0.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[r * 0.98, 48]} />
          <meshStandardMaterial map={electrodes ?? undefined} transparent metalness={0.6} roughness={0.35} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
      </Part>
      <Part id="leads">
        <Wire points={[[-1.6, y0, 0], [-1.6, 0, 0]]} radius={0.25} />
        <Wire points={[[1.6, y0, 0], [1.6, 0, 0]]} radius={0.25} />
      </Part>
    </group>
  );
}

/* ---------- RC522 RFID reader module ---------- */

const rc522Pins = ["pin-sda", "pin-sck", "pin-mosi", "pin-miso", "pin-irq", "pin-gnd", "pin-rst", "pin-3v3"] as const;
const rc522Labels = ["SDA", "SCK", "MOSI", "MISO", "IRQ", "GND", "RST", "3.3V"];

export function Rc522Model({ model }: { model: ComponentModel }) {
  const W = 60;
  const D = 40;
  const top = 3;
  const coil = useMarking({
    lines: [],
    width: 768,
    height: 768,
    draw: (ctx, w, h) => {
      ctx.strokeStyle = "#d9a441";
      ctx.lineWidth = w * 0.03;
      for (let i = 0; i < 4; i++) {
        const m = w * (0.06 + i * 0.06);
        ctx.beginPath();
        ctx.roundRect(m, m, w - 2 * m, h - 2 * m, w * 0.04);
        ctx.stroke();
      }
    },
  });
  const zs = rc522Pins.map((_, i) => (i - 3.5) * 2.54);
  return (
    <group>
      <Part id="pcb">
        <Board
          size={[W, D]}
          top={top}
          color={model.tint ?? "#1f4fa8"}
          silk={(ctx, w) => {
            rc522Labels.forEach((l, i) => silkText(ctx, w, W, l, -W / 2 + 6.5, zs[i]!, 1.3));
            silkText(ctx, w, W, "RFID-RC522", -12, -15.5, 1.6);
          }}
        />
      </Part>
      <Part id="antenna-coil">
        <mesh position={[11, top + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[34, 34]} />
          <meshStandardMaterial map={coil ?? undefined} transparent metalness={0.7} roughness={0.3} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
      </Part>
      <Part id="mfrc522-chip">
        <Chip size={[5, 0.85, 5]} position={[-15, top, 4]} marking={["MFRC522"]} />
      </Part>
      <Part id="crystal">
        <RoundedBox args={[11, 3.5, 4.6]} radius={1.6} smoothness={3} position={[-14, top + 1.75, -7]} castShadow>
          <PlatedMaterial roughness={0.22} />
        </RoundedBox>
      </Part>
      <Part id="power-led">
        <SmdLed position={[-21, top, 13]} color="#ff3b30" />
      </Part>
      {rc522Pins.map((id, i) => (
        <Part key={id} id={id}>
          <RoundedBox args={[2.5, 2.5, 2.5]} radius={0.12} smoothness={2} position={[-W / 2 + 2.5, top - PCB_T - 1.25, zs[i]!]} castShadow>
            <MouldMaterial color="#141416" roughness={0.55} />
          </RoundedBox>
          <mesh position={[-W / 2 + 2.5, top - 5, zs[i]!]} castShadow>
            <boxGeometry args={[0.64, 8, 0.64]} />
            <GoldMaterial />
          </mesh>
        </Part>
      ))}
      <Part id="tag">
        {/* A key-fob tag resting beside the reader. */}
        <group position={[46, 0, 8]} rotation={[0, 0.5, 0]}>
          <RoundedBox args={[22, 4, 30]} radius={1.8} smoothness={4} position={[0, 2, 0]} castShadow>
            <MouldMaterial color="#2a62d6" roughness={0.45} />
          </RoundedBox>
          <mesh position={[0, 2, -11]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[3, 1, 12, 32]} />
            <PlatedMaterial roughness={0.3} />
          </mesh>
        </group>
      </Part>
    </group>
  );
}

/* ---------- 0.96 inch SSD1306 OLED module (I2C) ---------- */

const oledPins = ["pin-gnd", "pin-vcc", "pin-scl", "pin-sda"] as const;
const oledLabels = ["GND", "VCC", "SCL", "SDA"];

export function OledModel({ model }: { model: ComponentModel }) {
  const W = 27.3;
  const D = 27.8;
  const top = 9;
  const screen = useMarking({
    lines: [],
    width: 1024,
    height: 512,
    background: "#05070a",
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#9fe8ff";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${h * 0.2}px ui-monospace, monospace`;
      ctx.fillText(model.marking ?? "CircuitLab", w * 0.05, h * 0.22);
      ctx.font = `600 ${h * 0.13}px ui-monospace, monospace`;
      ctx.fillText("T = 24.5 C", w * 0.05, h * 0.52);
      ctx.fillRect(w * 0.05, h * 0.75, w * 0.62, h * 0.08);
      ctx.strokeStyle = "#9fe8ff";
      ctx.lineWidth = h * 0.015;
      ctx.strokeRect(w * 0.05, h * 0.75, w * 0.9, h * 0.08);
    },
  });
  const xs = oledPins.map((_, i) => (i - 1.5) * 2.54);
  const pinPos = useMemo<V3[]>(() => xs.map((x) => [x, top - PCB_T - 4, -D / 2 + 1.6] as V3), [xs]);
  return (
    <group>
      <Part id="pcb">
        <Board
          size={[W, D]}
          top={top}
          color={model.tint ?? "#1f3d8a"}
          silk={(ctx, w) => oledLabels.forEach((l, i) => silkText(ctx, w, W, l, xs[i]!, -D / 2 + 4, 1.1))}
        />
      </Part>
      <Part id="glass-panel">
        <mesh position={[0, top + 0.7, 2.2]} castShadow>
          <boxGeometry args={[26.7, 1.4, 19.3]} />
          <meshPhysicalMaterial color="#0b0d12" roughness={0.08} clearcoat={1} metalness={0.2} />
        </mesh>
      </Part>
      <Part id="active-area">
        <mesh position={[0, top + 1.41, 1.6]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[21.7, 10.9]} />
          <meshStandardMaterial map={screen ?? undefined} emissive="#9fe8ff" emissiveIntensity={0.15} roughness={0.2} />
        </mesh>
      </Part>
      <Part id="fpc-ribbon">
        {/* The flexible ribbon leaves the glass and wraps round the board edge to the back. */}
        <mesh position={[0, top + 0.05, D / 2 - 1.2]} castShadow>
          <boxGeometry args={[12, 0.12, 2.4]} />
          <meshStandardMaterial color="#c8862c" roughness={0.5} />
        </mesh>
        <mesh position={[0, top - PCB_T / 2, D / 2 + 0.1]}>
          <boxGeometry args={[12, PCB_T + 0.3, 0.12]} />
          <meshStandardMaterial color="#c8862c" roughness={0.5} />
        </mesh>
      </Part>
      {/* Underside parts: turn the model over to see them. */}
      <Part id="regulator">
        <mesh position={[6, top - PCB_T - 0.55, 2]} castShadow>
          <boxGeometry args={[2.9, 1.1, 1.6]} />
          <MouldMaterial color="#1b1b1e" roughness={0.6} />
        </mesh>
      </Part>
      <Part id="address-resistor">
        <mesh position={[-6, top - PCB_T - 0.25, -2]} castShadow>
          <boxGeometry args={[1.6, 0.5, 0.8]} />
          <meshStandardMaterial color="#1c1c1e" roughness={0.5} />
        </mesh>
      </Part>
      {oledPins.map((id, i) => (
        <Part key={id} id={id}>
          <RoundedBox args={[2.5, 2.5, 2.5]} radius={0.12} smoothness={2} position={[xs[i]!, top - PCB_T - 1.25, -D / 2 + 1.6]} castShadow>
            <MouldMaterial color="#141416" roughness={0.55} />
          </RoundedBox>
          <BoxInstances positions={[pinPos[i]!]} size={[0.64, 8, 0.64]}>
            <GoldMaterial />
          </BoxInstances>
        </Part>
      ))}
    </group>
  );
}
