"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import type { ComponentModel } from "@/domain/components/component-schema";
import { Board, Chip, ChipLeads, PCB_T, silkText, SmdLed, UsbAPlug } from "../board-parts";
import { BoxInstances, GoldMaterial, MouldMaterial, PlatedMaterial, SmoothWire, useMarking, type V3 } from "../kit";
import { Part } from "../part";

/* ---------- Handheld digital multimeter ---------- */

const jackXs = { "jack-10a": -24, "jack-ma": -8, "jack-com": 8, "jack-v": 24 } as const;

function Probe({ from, color, end }: { from: V3; color: string; end: V3 }) {
  const [ex, , ez] = end;
  const dir = Math.sign(ex) || 1;
  return (
    <group>
      {/* Shrouded plug in the jack, cable, then the probe lying on the bench. */}
      <mesh position={[from[0], from[1] + 4, from[2]]} castShadow>
        <cylinderGeometry args={[2.6, 2.6, 8, 24]} />
        <MouldMaterial color={color} roughness={0.5} />
      </mesh>
      <SmoothWire points={[[from[0], from[1] + 8, from[2]], [from[0], from[1] + 20, from[2] + 10], [ex * 0.6, 14, ez - 18], [ex - dir * 34, 2, ez]]} radius={1.3} segments={100}>
        <MouldMaterial color={color} roughness={0.45} />
      </SmoothWire>
      <group position={[ex - dir * 4, 4, ez]} rotation={[0, 0, (dir * Math.PI) / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[3.6, 3, 60, 24]} />
          <MouldMaterial color={color} roughness={0.5} />
        </mesh>
        <mesh position={[0, -27, 0]} castShadow>
          <cylinderGeometry args={[5.5, 5.5, 2.5, 24]} />
          <MouldMaterial color={color} roughness={0.5} />
        </mesh>
        <mesh position={[0, -38, 0]} castShadow>
          <cylinderGeometry args={[0.9, 0.3, 20, 16]} />
          <PlatedMaterial roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

export function MultimeterModel({ model }: { model: ComponentModel }) {
  const H = 34;
  const lcd = useMarking({
    lines: [],
    width: 640,
    height: 320,
    background: "#b8c4a6",
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#1c241a";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${h * 0.55}px ui-monospace, monospace`;
      ctx.fillText(model.marking ?? "4.98", w * 0.8, h * 0.55);
      ctx.font = `700 ${h * 0.16}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("V", w * 0.94, h * 0.6);
      ctx.textAlign = "left";
      ctx.fillText("DC", w * 0.06, h * 0.2);
      ctx.fillText("AUTO", w * 0.06, h * 0.85);
    },
  });
  const ring = useMarking({
    lines: [],
    width: 512,
    height: 512,
    draw: (ctx, w, h) => {
      const labels = ["OFF", "V⎓", "V~", "mV", "Ω", "•)))", "→|", "mA", "A"];
      ctx.fillStyle = "#e9ecef";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${h * 0.065}px ui-sans-serif, system-ui, sans-serif`;
      labels.forEach((l, i) => {
        const a = -Math.PI * 0.95 + (i / (labels.length - 1)) * Math.PI * 0.9 - Math.PI / 2 + Math.PI * 0.475;
        ctx.fillText(l, w / 2 + Math.cos(a - Math.PI / 2) * w * 0.42, h / 2 + Math.sin(a - Math.PI / 2) * h * 0.42);
      });
    },
  });
  const jackLabels = useMarking({
    lines: [],
    width: 1024,
    height: 96,
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#e9ecef";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${h * 0.5}px ui-sans-serif, system-ui, sans-serif`;
      [["10A", -24], ["mA", -8], ["COM", 8], ["VΩ", 24]].forEach(([t, x]) => ctx.fillText(String(t), w / 2 + (Number(x) / 72) * w, h / 2));
    },
  });
  return (
    // Prop the meter up and turn it so the display and dial face the default camera.
    <group rotation={[1.3, 0, 0]}>
      <group rotation={[0, Math.PI, 0]}>
        <Part id="holster">
        <RoundedBox args={[80, H, 156]} radius={8} smoothness={4} position={[0, H / 2, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial color={model.tint ?? "#f2b705"} roughness={0.65} />
        </RoundedBox>
      </Part>
      <RoundedBox args={[70, 4, 146]} radius={3} smoothness={3} position={[0, H + 0.5, 0]}>
        <meshPhysicalMaterial color="#2a2c30" roughness={0.6} />
      </RoundedBox>
      <Part id="display">
        <mesh position={[0, H + 2.55, -44]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[56, 28]} />
          <meshPhysicalMaterial map={lcd ?? undefined} roughness={0.15} clearcoat={1} />
        </mesh>
      </Part>
      <Part id="function-buttons">
        {[-18, 0, 18].map((x) => (
          <RoundedBox key={x} args={[12, 2.4, 6]} radius={1.2} smoothness={2} position={[x, H + 3.2, -20]} castShadow>
            <MouldMaterial color="#4a4d53" roughness={0.6} />
          </RoundedBox>
        ))}
      </Part>
      <Part id="dial">
        <mesh position={[0, H + 2.55, 12]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial map={ring ?? undefined} transparent polygonOffset polygonOffsetFactor={-2} depthWrite={false} />
        </mesh>
        <mesh position={[0, H + 5, 12]} castShadow>
          <cylinderGeometry args={[17, 18, 5, 48]} />
          <MouldMaterial color="#3a3d42" roughness={0.55} />
        </mesh>
        <RoundedBox args={[6, 4, 30]} radius={1.5} smoothness={2} position={[0, H + 8.5, 12]} rotation={[0, -0.5, 0]} castShadow>
          <MouldMaterial color="#25272b" roughness={0.5} />
        </RoundedBox>
      </Part>
      <mesh position={[0, H + 2.56, 52]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[72, 6.75]} />
        <meshStandardMaterial map={jackLabels ?? undefined} transparent polygonOffset polygonOffsetFactor={-2} depthWrite={false} />
      </mesh>
      {(Object.keys(jackXs) as (keyof typeof jackXs)[]).map((id) => (
        <Part key={id} id={id}>
          <mesh position={[jackXs[id], H + 2.6, 62]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.4, 4.4, 32]} />
            <meshStandardMaterial color={id === "jack-com" ? "#1c1c1e" : "#c0262d"} roughness={0.5} polygonOffset polygonOffsetFactor={-2} />
          </mesh>
          <mesh position={[jackXs[id], H + 2.62, 62]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[2.4, 24]} />
            <meshStandardMaterial color="#060607" roughness={0.9} polygonOffset polygonOffsetFactor={-2} />
          </mesh>
        </Part>
      ))}
      <Part id="probe-black">
        <Probe from={[jackXs["jack-com"], H + 2.5, 62]} color="#1b1b1e" end={[-40, 0, 110]} />
      </Part>
      <Part id="probe-red">
        <Probe from={[jackXs["jack-v"], H + 2.5, 62]} color="#c0262d" end={[44, 0, 104]} />
      </Part>
      </group>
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
