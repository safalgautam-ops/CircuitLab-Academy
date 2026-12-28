"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import type { ComponentModel } from "@/domain/components/component-schema";
import { Board, Chip, ChipLeads, PCB_T, silkText, SmdLed, UsbAPlug } from "../board-parts";
import { BoxInstances, GoldMaterial, MouldMaterial, PlatedMaterial, SmoothWire, useMarking, type V3 } from "../kit";
import { Part } from "../part";

/* ---------- Handheld digital multimeter ---------- */

/** Face front (z) where silk and controls sit; the meter stands upright facing +z. */
const FACE_Z = 18.5;

/**
 * A test lead: a shrouded plug in a jack at `jack`, a cable drooping down the
 * front of the meter, and the probe barrel resting against the base.
 */
function Lead({ jack, color, side }: { jack: V3; color: string; side: 1 | -1 }) {
  const [jx, jy] = jack;
  const restX = side * 34;
  return (
    <group>
      <mesh position={[jx, jy, FACE_Z + 3]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[3, 3, 9, 24]} />
        <MouldMaterial color={color} roughness={0.5} />
      </mesh>
      <SmoothWire
        points={[
          [jx, jy, FACE_Z + 7],
          [jx, jy - 14, FACE_Z + 12],
          [jx * 0.5, 20, FACE_Z + 26],
          [restX, 6, FACE_Z + 30],
        ]}
        radius={1.4}
        segments={90}
      >
        <MouldMaterial color={color} roughness={0.45} />
      </SmoothWire>
      {/* Probe barrel lying on the bench, pointing forward. */}
      <group position={[restX, 5, FACE_Z + 34]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[3.4, 2.8, 56, 24]} />
          <MouldMaterial color={color} roughness={0.5} />
        </mesh>
        <mesh position={[0, 24, 0]} castShadow>
          <cylinderGeometry args={[3.9, 3.6, 10, 24]} />
          <MouldMaterial color={color} roughness={0.5} />
        </mesh>
        <mesh position={[0, 46, 0]} castShadow>
          <cylinderGeometry args={[0.8, 0.25, 28, 16]} />
          <PlatedMaterial roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

const jacks = [
  { id: "jack-10a", x: -24, y: 50, color: "#c0262d" },
  { id: "jack-ma", x: 24, y: 50, color: "#c0262d" },
  { id: "jack-com", x: -24, y: 26, color: "#2b2d31" },
  { id: "jack-v", x: 24, y: 26, color: "#c0262d" },
] as const;

export function MultimeterModel({ model }: { model: ComponentModel }) {
  const W = 92;
  const H = 184;
  const D = 36;
  const cy = H / 2;
  const dialC: [number, number] = [0, 86];
  const dialR = 31;

  // The big LCD readout.
  const lcd = useMarking({
    lines: [],
    width: 680,
    height: 300,
    background: "#aebaa2",
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#20271c";
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";
      ctx.font = `700 ${h * 0.14}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("AUTO  ⎓", w * 0.05, h * 0.2);
      ctx.fillText("True RMS", w * 0.62, h * 0.2);
      ctx.textAlign = "right";
      ctx.font = `700 ${h * 0.42}px ui-monospace, monospace`;
      ctx.fillText(model.marking ?? "6.00000", w * 0.88, h * 0.56);
      ctx.font = `700 ${h * 0.18}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("V", w * 0.97, h * 0.6);
      ctx.textAlign = "left";
      ctx.font = `600 ${h * 0.1}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("600000 counts", w * 0.05, h * 0.9);
    },
  });

  // The dark face: silkscreen labels for the dial, jacks and sections.
  const face = useMarking({
    lines: [],
    width: Math.round(W * 7),
    height: Math.round(H * 7),
    background: "#2a2c31",
    draw: (ctx, cw, ch) => {
      const px = (x: number) => (x / W + 0.5) * cw;
      const py = (y: number) => (1 - y / H) * ch;
      ctx.fillStyle = "#e9ecef";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      // Dial position labels around the knob.
      const positions = ["OFF", "V⎓", "mV⎓", "V∼", "Hz%", "Ω", "·)))", "→|", "μA", "mA", "A", "LoZ"];
      ctx.font = `700 ${ch * 0.022}px ui-sans-serif, system-ui, sans-serif`;
      positions.forEach((label, i) => {
        const a = -Math.PI / 2 + (i / positions.length) * Math.PI * 2;
        ctx.fillText(label, px(dialC[0] + Math.cos(a) * (dialR + 8)), py(dialC[1] + Math.sin(a) * (dialR + 8)));
      });
      // Jack labels.
      ctx.font = `700 ${ch * 0.02}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("10A", px(-24), py(60));
      ctx.fillText("mA μA", px(24), py(60));
      ctx.fillText("COM", px(-24), py(36));
      ctx.fillText("VΩHz%", px(24), py(36));
      // Fuse warnings and feature text.
      ctx.fillStyle = "#c9ccd1";
      ctx.font = `600 ${ch * 0.013}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("10A max FUSED", px(-24), py(44));
      ctx.fillText("CAT III 1000V", px(24), py(44));
      ctx.fillText("600mA max FUSED", px(0), py(14));
      ctx.fillStyle = "#f2b705";
      ctx.font = `700 ${ch * 0.03}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("True RMS", px(0), py(66));
    },
  });

  return (
    <group>
      <Part id="holster">
        {/* Red rubber holster. */}
        <RoundedBox args={[W, H, D]} radius={11} smoothness={4} position={[0, cy, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial color={model.tint ?? "#d1332e"} roughness={0.6} clearcoat={0.3} />
        </RoundedBox>
        {/* Side grip bumps. */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * (W / 2 - 1), cy, 0]} castShadow>
            <capsuleGeometry args={[5, H * 0.5, 8, 16]} />
            <meshPhysicalMaterial color={model.tint ?? "#d1332e"} roughness={0.65} />
          </mesh>
        ))}
      </Part>

      {/* Dark front panel inset into the holster. */}
      <RoundedBox args={[W - 14, H - 18, 7]} radius={7} smoothness={3} position={[0, cy + 1, D / 2 - 3]} castShadow>
        <meshPhysicalMaterial color="#2a2c31" roughness={0.55} />
      </RoundedBox>
      <mesh position={[0, cy + 1, FACE_Z]} rotation={[0, 0, 0]}>
        <planeGeometry args={[W - 14, H - 18]} />
        <meshStandardMaterial map={face ?? undefined} transparent roughness={0.7} polygonOffset polygonOffsetFactor={-1} depthWrite={false} />
      </mesh>

      <Part id="display">
        <RoundedBox args={[70, 40, 3]} radius={2.5} smoothness={2} position={[0, 150, FACE_Z - 0.5]} castShadow>
          <meshStandardMaterial color="#8c968230" roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 150, FACE_Z + 1.2]}>
          <planeGeometry args={[64, 28]} />
          <meshPhysicalMaterial map={lcd ?? undefined} roughness={0.12} clearcoat={1} />
        </mesh>
      </Part>

      <Part id="function-buttons">
        {[
          { x: -27, y: 127, c: "#3a3d42" },
          { x: -9, y: 127, c: "#3a3d42" },
          { x: 9, y: 127, c: "#3a3d42" },
          { x: 27, y: 127, c: "#3a3d42" },
          { x: -27, y: 116, c: "#f2b705" },
          { x: -9, y: 116, c: "#3a3d42" },
          { x: 9, y: 116, c: "#3a3d42" },
          { x: 27, y: 116, c: "#c0262d" },
        ].map(({ x, y, c }, i) => (
          <RoundedBox key={i} args={[14, 7, 3.5]} radius={1.6} smoothness={2} position={[x, y, FACE_Z]} castShadow>
            <MouldMaterial color={c} roughness={0.55} />
          </RoundedBox>
        ))}
      </Part>

      <Part id="dial">
        {/* Round dial base. */}
        <mesh position={[dialC[0], dialC[1], FACE_Z - 1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[dialR, dialR + 1, 4, 64]} />
          <MouldMaterial color="#1f2125" roughness={0.5} />
        </mesh>
        <mesh position={[dialC[0], dialC[1], FACE_Z + 1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[dialR - 5, dialR - 5, 3, 64]} />
          <MouldMaterial color="#303338" roughness={0.5} />
        </mesh>
        {/* Red pointer knob, turned to the voltage position (upper left). */}
        <group position={[dialC[0], dialC[1], FACE_Z + 3]} rotation={[0, 0, Math.PI * 0.72]}>
          <RoundedBox args={[13, dialR * 1.7, 9]} radius={4} smoothness={3} castShadow>
            <MouldMaterial color="#c0262d" roughness={0.45} clearcoat={0.4} />
          </RoundedBox>
          <mesh position={[0, dialR * 0.62, 5]}>
            <cylinderGeometry args={[2, 2, 2, 16]} />
            <meshStandardMaterial color="#f4f4f4" roughness={0.4} />
          </mesh>
        </group>
        <mesh position={[dialC[0], dialC[1], FACE_Z + 4]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[6, 6, 4, 24]} />
          <MouldMaterial color="#17181b" roughness={0.5} />
        </mesh>
      </Part>

      {jacks.map((j) => (
        <Part key={j.id} id={j.id}>
          {/* Coloured shroud ring and the recessed socket. */}
          <mesh position={[j.x, j.y, FACE_Z]}>
            <ringGeometry args={[3.2, 5.6, 40]} />
            <meshStandardMaterial color={j.color} roughness={0.5} polygonOffset polygonOffsetFactor={-2} />
          </mesh>
          <mesh position={[j.x, j.y, FACE_Z - 0.3]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[3.2, 3.2, 5, 24, 1, true]} />
            <meshStandardMaterial color={j.color} roughness={0.5} side={2} />
          </mesh>
          <mesh position={[j.x, j.y, FACE_Z - 3]}>
            <circleGeometry args={[3.2, 24]} />
            <meshStandardMaterial color="#09090a" roughness={0.9} />
          </mesh>
        </Part>
      ))}

      <Part id="probe-black">
        <Lead jack={[-24, 26, FACE_Z]} color="#1b1b1e" side={-1} />
      </Part>
      <Part id="probe-red">
        <Lead jack={[24, 26, FACE_Z]} color="#c0262d" side={1} />
      </Part>
    </group>
  );
}

/* ---------- USB-to-UART adapter ---------- */

const uartPins = ["pin-dtr", "pin-rxd", "pin-txd", "pin-vcc", "pin-cts", "pin-gnd"] as const;
const uartLabels = ["DTR", "RXD", "TXD", "VCC", "CTS", "GND"];

export function UsbUartModel({ model }: { model: ComponentModel }) {
  const W = 36;
  const D = 17;
  const top = 3;
  const pinX = W / 2 + 2;
  const zs = uartPins.map((_, i) => (i - 2.5) * 2.54);
  return (
    <group>
      <Part id="pcb">
        <Board
          size={[W, D]}
          top={top}
          color={model.tint ?? "#2b3f9e"}
          silk={(ctx, w) => {
            uartLabels.forEach((l, i) => silkText(ctx, w, W, l, W / 2 - 4.2, zs[i]!, 1.2));
            silkText(ctx, w, W, "3V3", 1, -6.4, 1.1);
            silkText(ctx, w, W, "5V", 8.2, -6.4, 1.1);
            silkText(ctx, w, W, "TX", -4, 6.6, 1);
            silkText(ctx, w, W, "RX", 0, 6.6, 1);
          }}
        />
      </Part>
      <Part id="usb-port">
        <UsbAPlug position={[-W / 2 + 1, top - PCB_T - 2.25 + 0.8, 0]} />
      </Part>
      <Part id="bridge-chip">
        <Chip size={[5, 0.9, 5]} position={[-5, top, -1]} marking={[model.marking ?? "CP2102"]} />
      </Part>
      <Part id="voltage-jumper">
        {[1, 4.6, 8.2].map((x) => (
          <mesh key={x} position={[x, top + 3, -4]} castShadow>
            <boxGeometry args={[0.64, 6, 0.64]} />
            <GoldMaterial />
          </mesh>
        ))}
        <RoundedBox args={[2.5, 2.5, 6]} radius={0.15} smoothness={2} position={[1.25, top + 1.25, -4]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <MouldMaterial color="#141416" roughness={0.55} />
        </RoundedBox>
        <RoundedBox args={[2.5, 6, 5.2]} radius={0.3} smoothness={2} position={[2.8, top + 5, -4]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <MouldMaterial color="#c0262d" roughness={0.5} />
        </RoundedBox>
      </Part>
      <Part id="activity-leds">
        <SmdLed position={[-4, top, 4.4]} color="#ff3b30" lit={false} />
        <SmdLed position={[0, top, 4.4]} color="#3ddc5a" lit={false} />
      </Part>
      {uartPins.map((id, i) => (
        <Part key={id} id={id}>
          {/* Right-angle header: pins point out of the board edge. */}
          <mesh position={[pinX + 2, top + 1.3, zs[i]!]} castShadow>
            <boxGeometry args={[8, 0.64, 0.64]} />
            <GoldMaterial />
          </mesh>
          <RoundedBox args={[2.5, 2.5, 2.5]} radius={0.12} smoothness={2} position={[pinX - 1.5, top + 1.3, zs[i]!]} castShadow>
            <MouldMaterial color="#141416" roughness={0.55} />
          </RoundedBox>
        </Part>
      ))}
    </group>
  );
}

/* ---------- CH341A programmer with SOIC-8 clip ---------- */

export function Ch341aModel({ model }: { model: ComponentModel }) {
  const W = 66;
  const D = 22;
  const top = 3;
  const zifPins = useMemo<V3[]>(() => Array.from({ length: 16 }, (_, i) => [(i % 8) * 2.54 - 8.9, top + 4.2, i < 8 ? 3.81 : -3.81] as V3), []);
  return (
    <group>
      <Part id="pcb">
        <Board
          size={[W, D]}
          top={top}
          color={model.tint ?? "#141518"}
          silk={(ctx, w) => {
            silkText(ctx, w, W, "24 / 25 SPI", 12, -9.4, 1.3);
            silkText(ctx, w, W, "PWR", -6, 8.8, 1);
            silkText(ctx, w, W, "ACT", -1, 8.8, 1);
            silkText(ctx, w, W, "1-2 PROG", -14, -8.8, 1);
          }}
        />
      </Part>
      <Part id="usb-plug">
        <UsbAPlug position={[-W / 2 + 1, top - PCB_T - 2.25 + 0.8, 0]} />
      </Part>
      <Part id="ch341-chip">
        <Chip size={[10, 1.6, 7.5]} position={[-12, top, 1]} marking={["CH341A"]} />
        <ChipLeads count={14} pitch={0.7} span={9.4} position={[-12, top + 0.1, 1]} />
      </Part>
      <Part id="regulator">
        <Chip size={[6.5, 1.6, 3.5]} position={[-2, top, -6]} marking={["AMS1117", "3.3"]} dot={false} />
      </Part>
      <Part id="mode-jumper">
        <RoundedBox args={[5, 5, 2.5]} radius={0.3} smoothness={2} position={[-14, top + 2.5, -7.5]} castShadow>
          <MouldMaterial color="#1d4fbf" roughness={0.5} />
        </RoundedBox>
      </Part>
      <Part id="leds">
        <SmdLed position={[-6, top, 7]} color="#ff3b30" />
        <SmdLed position={[-1, top, 7]} color="#3ddc5a" lit={false} />
      </Part>
      <Part id="zif-socket">
        <RoundedBox args={[22, 4, 15]} radius={0.5} smoothness={2} position={[12, top + 2, 0]} castShadow>
          <MouldMaterial color="#2a8a4a" roughness={0.45} />
        </RoundedBox>
        <group position={[12, 0, 0]}>
          <BoxInstances positions={zifPins} size={[1, 0.2, 1.6]}>
            <meshStandardMaterial color="#0b0b0c" roughness={0.9} />
          </BoxInstances>
        </group>
      </Part>
      <Part id="zif-lever">
        <mesh position={[24, top + 3, 5.5]} rotation={[0, 0, -0.15]} castShadow>
          <cylinderGeometry args={[0.6, 0.6, 18, 12]} />
          <PlatedMaterial roughness={0.3} />
        </mesh>
        <mesh position={[25.3, top + 11.5, 5.5]} castShadow>
          <cylinderGeometry args={[1.2, 1.2, 4, 16]} />
          <MouldMaterial color="#2a8a4a" roughness={0.45} />
        </mesh>
      </Part>
      <Part id="soic-clip">
        <group position={[18, 0, 38]}>
          <SmoothWire points={[[-6, 4, -2], [-12, 8, -14], [-8, 10, -24], [-6, top + 5, -30]]} radius={1.4} segments={60}>
            <meshStandardMaterial color="#9aa0a6" roughness={0.6} />
          </SmoothWire>
          <RoundedBox args={[12, 5, 8]} radius={1} smoothness={2} position={[0, 4, 0]} castShadow>
            <MouldMaterial color="#d8d9db" roughness={0.5} />
          </RoundedBox>
          {[-1, 1].map((s) => (
            <group key={s}>
              <mesh position={[0, 7, s * 4.5]} rotation={[s * 0.35, 0, 0]} castShadow>
                <boxGeometry args={[10, 8, 1.6]} />
                <MouldMaterial color="#d8d9db" roughness={0.5} />
              </mesh>
              <BoxInstances positions={[-1.905, -0.635, 0.635, 1.905].map((x) => [x, 1.2, s * 3.4] as V3)} size={[0.5, 2.5, 0.4]}>
                <GoldMaterial />
              </BoxInstances>
            </group>
          ))}
          <mesh position={[-4, 9.6, 5]} rotation={[0.35, 0, 0]}>
            <circleGeometry args={[0.6, 16]} />
            <meshStandardMaterial color="#c0262d" roughness={0.6} />
          </mesh>
        </group>
      </Part>
    </group>
  );
}

/* ---------- 8-channel USB logic analyzer ---------- */

const probeColors = ["#1b1b1e", "#6b3a1f", "#c4161c", "#ee7a1a", "#f2c718", "#178a3c", "#1f4fbf", "#7a3fb0", "#8a8a8a", "#f2f2f2"];

export function LogicAnalyzerModel({ model }: { model: ComponentModel }) {
  const label = useMarking({
    lines: [],
    width: 1024,
    height: 512,
    background: "#e9ecef",
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#24262b";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `800 ${h * 0.16}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText(model.marking ?? "LOGIC 8CH", w / 2, h * 0.3);
      ctx.font = `600 ${h * 0.09}px ui-sans-serif, system-ui, sans-serif`;
      const pins = ["CH1", "CH2", "CH3", "CH4", "CH5", "CH6", "CH7", "CH8", "CLK", "GND"];
      pins.forEach((p, i) => ctx.fillText(p, w * (0.08 + (i % 5) * 0.21), h * (i < 5 ? 0.66 : 0.86)));
    },
  });
  const pinPos = useMemo<V3[]>(() => Array.from({ length: 10 }, (_, i) => [27, 7.5 + (i < 5 ? 1.27 : -1.27), ((i % 5) - 2) * 2.54] as V3), []);
  const signalPins = pinPos.slice(0, 9);
  const groundPin = pinPos[9]!;
  return (
    <group>
      <Part id="case">
        <RoundedBox args={[52, 13, 26]} radius={2} smoothness={4} position={[0, 7.5, 0]} castShadow>
          <meshStandardMaterial color="#9aa3ad" metalness={0.85} roughness={0.38} />
        </RoundedBox>
      </Part>
      <Part id="label">
        <mesh position={[0, 14.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[44, 20]} />
          <meshStandardMaterial map={label ?? undefined} roughness={0.6} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
      </Part>
      <Part id="usb-port">
        <mesh position={[-26.05, 7.5, 0]} castShadow>
          <boxGeometry args={[0.4, 3.2, 7.8]} />
          <meshStandardMaterial color="#c4c8cd" metalness={1} roughness={0.3} />
        </mesh>
        <mesh position={[-26.3, 7.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[6.4, 1.8]} />
          <meshStandardMaterial color="#0b0b0c" roughness={0.9} />
        </mesh>
      </Part>
      <Part id="channel-pins">
        <RoundedBox args={[3, 5.2, 13]} radius={0.3} smoothness={2} position={[26.2, 7.5, 0]}>
          <MouldMaterial color="#141416" roughness={0.55} />
        </RoundedBox>
        <BoxInstances positions={signalPins.map(([x, y, z]) => [x + 3, y, z] as V3)} size={[6, 0.64, 0.64]}>
          <GoldMaterial />
        </BoxInstances>
      </Part>
      <Part id="ground-pin">
        <mesh position={[groundPin[0] + 3, groundPin[1], groundPin[2]]} castShadow>
          <boxGeometry args={[6, 0.64, 0.64]} />
          <GoldMaterial />
        </mesh>
      </Part>
      <Part id="probe-leads">
        {pinPos.map(([, y, z], i) => (
          <SmoothWire key={i} points={[[33, y, z], [42, y - 1, z * 1.6], [56, 2.5, z * 3 + (i - 4.5) * 0.4], [72, 2.5, (i - 4.5) * 7]]} radius={0.55} segments={60}>
            <MouldMaterial color={probeColors[i]!} roughness={0.45} />
          </SmoothWire>
        ))}
      </Part>
      <Part id="grabbers">
        {pinPos.map((_, i) => (
          <group key={i} position={[80, 2.6, (i - 4.5) * 7]} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <cylinderGeometry args={[2.2, 2.2, 16, 16]} />
              <MouldMaterial color={i === 9 ? "#1b1b1e" : probeColors[i] === "#1b1b1e" ? "#3a3d42" : "#d8d9db"} roughness={0.5} />
            </mesh>
            <mesh position={[0, -10, 0]} castShadow>
              <cylinderGeometry args={[0.5, 0.5, 5, 10]} />
              <PlatedMaterial roughness={0.3} />
            </mesh>
          </group>
        ))}
      </Part>
    </group>
  );
}

/* ---------- Soldering iron in its stand ---------- */

export function SolderingIronModel({ model }: { model: ComponentModel }) {
  /* The iron lies along +x, tip end raised slightly as it rests in the coil holder. */
  const coil = useMemo(() => {
    const pts: V3[] = [];
    for (let i = 0; i <= 260; i++) {
      const t = i / 260;
      const a = t * Math.PI * 2 * 9;
      pts.push([-10 + t * 46, 22 + Math.cos(a) * 7, Math.sin(a) * 7]);
    }
    return pts;
  }, []);
  return (
    <group>
      <Part id="stand">
        <RoundedBox args={[90, 6, 46]} radius={2} smoothness={3} position={[0, 3, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#2b2d31" metalness={0.4} roughness={0.5} />
        </RoundedBox>
        <SmoothWire points={coil} radius={0.6} segments={900}>
          <PlatedMaterial roughness={0.3} />
        </SmoothWire>
        <mesh position={[-12, 14, 0]} castShadow>
          <cylinderGeometry args={[1.2, 1.2, 18, 12]} />
          <PlatedMaterial roughness={0.35} />
        </mesh>
      </Part>
      <Part id="brass-wool">
        <mesh position={[-30, 9, 12]} castShadow>
          <cylinderGeometry args={[10, 10, 8, 32, 1, true]} />
          <PlatedMaterial roughness={0.3} />
        </mesh>
        <mesh position={[-30, 11, 12]}>
          <sphereGeometry args={[8.5, 16, 12]} />
          <meshStandardMaterial color="#c9a14a" metalness={0.9} roughness={0.75} wireframe />
        </mesh>
      </Part>
      <group position={[0, 22, 0]} rotation={[0, 0, 0.08]}>
        <Part id="tip">
          <mesh position={[60, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.35, 2.2, 18, 24]} />
            <meshStandardMaterial color="#7d8187" metalness={1} roughness={0.35} />
          </mesh>
        </Part>
        <Part id="heater-barrel">
          <mesh position={[38, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
            <cylinderGeometry args={[3.2, 3.2, 28, 32]} />
            <meshStandardMaterial color="#b9bdc2" metalness={1} roughness={0.25} />
          </mesh>
        </Part>
        <Part id="grip">
          <mesh position={[10, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
            <cylinderGeometry args={[5.2, 4.6, 34, 32]} />
            <MouldMaterial color={model.tint ?? "#1c1c1f"} roughness={0.85} />
          </mesh>
          <mesh position={[-14, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
            <cylinderGeometry args={[3.6, 5.2, 14, 32]} />
            <MouldMaterial color="#c0262d" roughness={0.6} />
          </mesh>
        </Part>
      </group>
      <Part id="cable">
        <SmoothWire points={[[-22, 21, 0], [-38, 19, 0], [-50, 8, -14], [-56, 3, -26], [-62, 2, -40]]} radius={1.8} segments={80}>
          <MouldMaterial color="#141416" roughness={0.6} />
        </SmoothWire>
      </Part>
    </group>
  );
}
