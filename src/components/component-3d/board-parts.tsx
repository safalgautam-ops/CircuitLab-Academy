"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { BoxInstances, GoldMaterial, Label, MouldMaterial, PlatedMaterial, useMarking, type V3 } from "./kit";

/**
 * Building blocks for circuit-board models: the board itself, chips, header
 * rows, connectors, buttons and LEDs. Units are millimetres; boards lie flat
 * with their top surface at `top`.
 */

export const PCB_T = 1.6;

/** Solder-mask board with a silkscreen texture drawn by `draw`. */
export function Board({
  size,
  top,
  color,
  silk,
  radius = 1,
}: {
  size: [number, number];
  top: number;
  color: string;
  silk?: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  radius?: number;
}) {
  const [w, d] = size;
  const texture = useMarking({ lines: [], width: Math.round(w * 24), height: Math.round(d * 24), draw: silk });
  return (
    <group>
      <RoundedBox args={[w, PCB_T, d]} radius={Math.min(radius, 0.79)} smoothness={2} position={[0, top - PCB_T / 2, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color={color} roughness={0.42} clearcoat={0.5} clearcoatRoughness={0.3} />
      </RoundedBox>
      {silk && texture && (
        <mesh position={[0, top + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[w, d]} />
          <meshStandardMaterial map={texture} transparent roughness={0.7} polygonOffset polygonOffsetFactor={-1} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}

/** Helper for silkscreen text on a board texture, in board millimetres. */
export function silkText(ctx: CanvasRenderingContext2D, w: number, boardW: number, text: string, xMm: number, zMm: number, sizeMm: number, rotate = 0) {
  const s = w / boardW;
  ctx.save();
  ctx.fillStyle = "#f4f4f2";
  ctx.font = `600 ${sizeMm * s}px ui-sans-serif, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.translate((xMm + boardW / 2) * s, zMm * s + ctx.canvas.height / 2);
  ctx.rotate(rotate);
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

/** A packaged chip with a printed marking. */
export function Chip({ size, position, marking, color = "#1b1b1e", dot = true }: { size: V3; position: V3; marking: string[]; color?: string; dot?: boolean }) {
  const [w, h, d] = size;
  return (
    <group position={position}>
      <RoundedBox args={size} radius={Math.min(0.15, h / 3)} smoothness={2} position={[0, h / 2, 0]} castShadow>
        <MouldMaterial color={color} roughness={0.6} />
      </RoundedBox>
      <Label position={[0, h + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} size={[w * 0.9, d * 0.7]} marking={{ lines: marking, width: 512, height: Math.round((512 * d) / w), color: "#cfcfcf", size: 0.2 }} />
      {dot && (
        <mesh position={[-w / 2 + Math.min(w, d) * 0.15, h + 0.006, d / 2 - Math.min(w, d) * 0.15]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[Math.min(w, d) * 0.07, 20]} />
          <meshStandardMaterial color="#0c0c0e" roughness={0.95} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
      )}
    </group>
  );
}

/** Small gull-wing leads along one or two sides of a chip, as instanced boxes. */
export function ChipLeads({ count, pitch, span, position, side = "both" }: { count: number; pitch: number; span: number; position: V3; side?: "both" | "one" }) {
  const positions = useMemo(() => {
    const out: V3[] = [];
    for (let i = 0; i < count; i++) {
      const x = position[0] + (i - (count - 1) / 2) * pitch;
      out.push([x, position[1], position[2] + span / 2]);
      if (side === "both") out.push([x, position[1], position[2] - span / 2]);
    }
    return out;
  }, [count, pitch, span, position, side]);
  return (
    <BoxInstances positions={positions} size={[pitch * 0.45, 0.2, 0.9]}>
      <PlatedMaterial roughness={0.3} />
    </BoxInstances>
  );
}

/**
 * A row of male header pins under a board: a black plastic carrier and
 * gold pins pointing down, `count` pins along x at depth `z`.
 */
export function HeaderUnder({ count, z, boardBottom, x0 = 0, pitch = 2.54 }: { count: number; z: number; boardBottom: number; x0?: number; pitch?: number }) {
  const len = count * pitch;
  const pins = useMemo(() => {
    const out: V3[] = [];
    for (let i = 0; i < count; i++) out.push([x0 + (i - (count - 1) / 2) * pitch, boardBottom - 4, z]);
    return out;
  }, [count, z, boardBottom, x0, pitch]);
  const tops = useMemo(() => pins.map(([x, , zz]) => [x, boardBottom + 1.9, zz] as V3), [pins, boardBottom]);
  return (
    <group>
      <RoundedBox args={[len, 2.5, 2.5]} radius={0.15} smoothness={2} position={[x0, boardBottom - 1.25, z]} castShadow>
        <MouldMaterial color="#141416" roughness={0.55} />
      </RoundedBox>
      <BoxInstances positions={pins} size={[0.64, 8, 0.64]}>
        <GoldMaterial />
      </BoxInstances>
      {/* Solder joints on top of the board. */}
      <BoxInstances positions={tops} size={[1.1, 0.6, 1.1]}>
        <meshStandardMaterial color="#cfd2d6" metalness={1} roughness={0.25} />
      </BoxInstances>
    </group>
  );
}

/** A metal RF shield can, as used on Wi-Fi modules. */
export function ShieldCan({ size, position, marking }: { size: V3; position: V3; marking: string[] }) {
  const [w, h, d] = size;
  return (
    <group position={position}>
      <RoundedBox args={size} radius={0.25} smoothness={2} position={[0, h / 2, 0]} castShadow>
        <meshStandardMaterial color="#c9ccd1" metalness={1} roughness={0.32} />
      </RoundedBox>
      <Label position={[0, h + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} size={[w * 0.85, d * 0.6]} marking={{ lines: marking, width: 512, height: Math.round((512 * d) / w), color: "#3c4047", size: 0.12 }} />
    </group>
  );
}

/** Module PCB antenna: bare board area with a meandering copper trace. */
export function PcbAntenna({ size, position, color }: { size: [number, number]; position: V3; color: string }) {
  const [w, d] = size;
  const trace = useMarking({
    lines: [],
    width: 512,
    height: Math.round((512 * d) / w),
    draw: (ctx, cw, ch) => {
      ctx.strokeStyle = "#c9a54a";
      ctx.lineWidth = ch * 0.05;
      ctx.beginPath();
      const steps = 7;
      ctx.moveTo(cw * 0.06, ch * 0.9);
      for (let i = 0; i <= steps; i++) {
        const x = cw * (0.1 + (0.8 * i) / steps);
        ctx.lineTo(x, i % 2 ? ch * 0.85 : ch * 0.15);
        ctx.lineTo(x + (cw * 0.8) / steps / 2, i % 2 ? ch * 0.85 : ch * 0.15);
      }
      ctx.stroke();
    },
  });
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[w, 0.8, d]} />
        <meshPhysicalMaterial color={color} roughness={0.45} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, 0.805, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial map={trace ?? undefined} transparent metalness={0.6} roughness={0.35} polygonOffset polygonOffsetFactor={-1} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** Micro-USB B receptacle; the opening faces -x. */
export function MicroUsb({ position }: { position: V3 }) {
  return (
    <group position={position}>
      <RoundedBox args={[5.5, 2.6, 7.6]} radius={0.5} smoothness={2} position={[0, 1.3, 0]} castShadow>
        <meshStandardMaterial color="#c4c8cd" metalness={1} roughness={0.28} />
      </RoundedBox>
      <mesh position={[-2.76, 1.35, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[6.6, 1.6]} />
        <meshStandardMaterial color="#0b0b0c" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** USB-C receptacle; the opening faces -x. */
export function UsbC({ position }: { position: V3 }) {
  return (
    <group position={position}>
      <RoundedBox args={[7.3, 3.2, 8.9]} radius={1.5} smoothness={4} position={[0, 1.6, 0]} castShadow>
        <meshStandardMaterial color="#c4c8cd" metalness={1} roughness={0.28} />
      </RoundedBox>
      <RoundedBox args={[0.2, 2.2, 7.8]} radius={0.09} smoothness={2} position={[-3.66, 1.6, 0]}>
        <meshStandardMaterial color="#0b0b0c" roughness={0.9} />
      </RoundedBox>
    </group>
  );
}

/** USB-A plug sticking out towards -x: metal shell with the plastic tongue inside. */
export function UsbAPlug({ position, tongue = "#f2f2f0" }: { position: V3; tongue?: string }) {
  return (
    <group position={position}>
      <mesh position={[-6, 2.25, 0]} castShadow>
        <boxGeometry args={[12, 4.5, 12]} />
        <meshStandardMaterial color="#cfd2d6" metalness={1} roughness={0.25} />
      </mesh>
      <mesh position={[-6.1, 1.4, 0]}>
        <boxGeometry args={[11.85, 1.8, 11]} />
        <meshStandardMaterial color={tongue} roughness={0.6} />
      </mesh>
      {[-3.5, -1.2, 1.2, 3.5].map((z) => (
        <mesh key={z} position={[-7.5, 2.31, z]}>
          <boxGeometry args={[7, 0.05, 1]} />
          <meshStandardMaterial color="#e2b65a" metalness={1} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

/** Small SMD tactile button. */
export function SmdButton({ position }: { position: V3 }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <boxGeometry args={[4.2, 1.5, 3.2]} />
        <meshStandardMaterial color="#c9ccd1" metalness={1} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.85, 0.85, 0.7, 24]} />
        <MouldMaterial color="#2a2a2e" roughness={0.6} />
      </mesh>
    </group>
  );
}

/** 0805-size LED that glows in `color`. */
export function SmdLed({ position, color, lit = true }: { position: V3; color: string; lit?: boolean }) {
  return (
    <mesh position={[position[0], position[1] + 0.35, position[2]]} castShadow>
      <boxGeometry args={[2, 0.7, 1.25]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={lit ? 1.2 : 0} roughness={0.3} transparent opacity={0.92} />
    </mesh>
  );
}

/** SMD passives scattered on a board for realism; not clickable. */
export function Passives({ positions }: { positions: V3[] }) {
  const caps = useMemo(() => positions.filter((_, i) => i % 2 === 0).map(([x, y, z]) => [x, y + 0.3, z] as V3), [positions]);
  const res = useMemo(() => positions.filter((_, i) => i % 2 === 1).map(([x, y, z]) => [x, y + 0.25, z] as V3), [positions]);
  return (
    <group>
      <BoxInstances positions={caps} size={[1.6, 0.6, 0.8]}>
        <meshStandardMaterial color="#b49a6e" roughness={0.6} />
      </BoxInstances>
      <BoxInstances positions={res} size={[1.6, 0.5, 0.8]}>
        <meshStandardMaterial color="#1c1c1e" roughness={0.5} />
      </BoxInstances>
    </group>
  );
}
