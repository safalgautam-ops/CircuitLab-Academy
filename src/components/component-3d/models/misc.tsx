"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { Object3D, Path, Shape, type InstancedMesh } from "three";
import type { ComponentModel } from "@/domain/components/component-schema";
import { Part, useSelectedPart } from "../part";
import { GoldMaterial, Label, MouldMaterial, PlatedMaterial, SmoothWire, useMarking, Wire, type MarkingOptions, type V3 } from "../kit";

/* ---------- 6 × 6 mm tactile switch ---------- */

export function TactileSwitchModel({ model }: { model: ComponentModel }) {
  const y0 = 3.5;
  const frame = useMemo(() => {
    const s = new Shape();
    s.moveTo(-3, -3);
    s.lineTo(3, -3);
    s.lineTo(3, 3);
    s.lineTo(-3, 3);
    s.lineTo(-3, -3);
    const hole = new Path();
    hole.absarc(0, 0, 1.9, 0, Math.PI * 2, true);
    s.holes.push(hole);
    return s;
  }, []);
  // Omron B3F: legs leaving the same side are joined inside; pressing connects one side to the other.
  const legs = (x: number): V3[][] =>
    [-2.25, 2.25].map((z) => [
      [x * 0.9, y0 + 0.4, z],
      [x, y0 + 0.4, z],
      [x, y0 - 1.2, z],
      [x * 1.06, y0 - 2, z],
      [x, y0 - 2.8, z],
      [x, 0, z],
    ]);
  return (
    <group>
      <Part id="housing">
        <RoundedBox args={[6, 3.1, 6]} radius={0.2} smoothness={2} position={[0, y0 + 1.55, 0]} castShadow>
          <MouldMaterial color="#232327" roughness={0.7} />
        </RoundedBox>
      </Part>
      <Part id="frame">
        <mesh position={[0, y0 + 3.1, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <extrudeGeometry args={[frame, { depth: 0.25, bevelEnabled: false, curveSegments: 48 }]} />
          <PlatedMaterial roughness={0.3} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0, y0 + 2.1, s * 3.06]} castShadow>
            <boxGeometry args={[2.4, 2.2, 0.12]} />
            <PlatedMaterial roughness={0.3} />
          </mesh>
        ))}
      </Part>
      <Part id="actuator">
        <mesh position={[0, y0 + 3.1 + 0.9, 0]} castShadow>
          <cylinderGeometry args={[1.75, 1.75, 1.8, 48]} />
          <MouldMaterial color={model.tint ?? "#2b2b30"} roughness={0.5} />
        </mesh>
      </Part>
      <Part id="legs-a">
        {legs(-3.25).map((points, i) => (
          <Wire key={i} points={points} radius={0.3} bend={0.3}>
            <PlatedMaterial roughness={0.3} />
          </Wire>
        ))}
      </Part>
      <Part id="legs-b">
        {legs(3.25).map((points, i) => (
          <Wire key={i} points={points} radius={0.3} bend={0.3}>
            <PlatedMaterial roughness={0.3} />
          </Wire>
        ))}
      </Part>
    </group>
  );
}

/* ---------- 5-pin signal relay ("sugar cube") ---------- */

export function RelayModel({ model }: { model: ComponentModel }) {
  const y0 = 3.2;
  const size: V3 = [19, 15.4, 15.6];
  const lines = (model.marking ?? "5VDC\n10A 30VDC").split("\n");
  // Common 5-pin layout, seen from above: coil pins and COM at one end, NC and NO at the other.
  const pins: { id: string; x: number; z: number }[] = [
    { id: "pin-com", x: -7.2, z: 0 },
    { id: "pin-coil-1", x: -5.2, z: -6 },
    { id: "pin-coil-2", x: -5.2, z: 6 },
    { id: "pin-nc", x: 6.8, z: -6 },
    { id: "pin-no", x: 6.8, z: 6 },
  ];
  return (
    <group>
      <Part id="case">
        <RoundedBox args={size} radius={0.6} smoothness={3} position={[0, y0 + size[1] / 2, 0]} castShadow>
          <MouldMaterial color={model.tint ?? "#1f5fb8"} roughness={0.35} clearcoat={0.4} />
        </RoundedBox>
        <Label position={[0, y0 + size[1] + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} size={[15, 10]} marking={{ lines, width: 512, height: 340, color: "#f2f5fa", size: 0.16 }} />
      </Part>
      {pins.map(({ id, x, z }) => (
        <Part key={id} id={id}>
          <mesh position={[x, y0 / 2, z]} castShadow>
            <boxGeometry args={[0.5, y0 + 0.4, 1]} />
            <PlatedMaterial roughness={0.3} />
          </mesh>
        </Part>
      ))}
    </group>
  );
}

/* ---------- AA cell ---------- */

export function AaCellModel({ model }: { model: ComponentModel }) {
  const r = 7.25;
  const len = 49;
  const wrap = useMarking({
    lines: [],
    width: 1024,
    height: 512,
    background: model.tint ?? "#20252c",
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#c79a2c";
      ctx.fillRect(w * 0.62, 0, w * 0.38, h);
      ctx.fillStyle = "#f4f4f4";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${h * 0.11}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText(model.marking ?? "AA  1.5 V", w * 0.31, h * 0.4);
      ctx.font = `500 ${h * 0.07}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("ALKALINE  LR6", w * 0.31, h * 0.6);
      ctx.fillStyle = "#20252c";
      ctx.font = `800 ${h * 0.2}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillText("+", w * 0.81, h * 0.5);
    },
  });
  return (
    <group rotation={[0, 0, -Math.PI / 2]} position={[0, r, 0]}>
      {/* Lying on its side: local +y (the positive end) points to world +x. */}
      <Part id="wrapper">
        <mesh castShadow>
          <cylinderGeometry args={[r, r, len, 64, 1, true]} />
          <meshPhysicalMaterial map={wrap ?? undefined} roughness={0.35} clearcoat={0.7} side={2} />
        </mesh>
        {[len / 2, -len / 2].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r - 0.35, 0.35, 12, 64]} />
            <meshPhysicalMaterial color={model.tint ?? "#20252c"} roughness={0.35} clearcoat={0.7} />
          </mesh>
        ))}
      </Part>
      <Part id="positive-terminal">
        <mesh position={[0, len / 2, 0]}>
          <cylinderGeometry args={[r - 0.6, r - 0.6, 0.3, 48]} />
          <PlatedMaterial roughness={0.35} />
        </mesh>
        <mesh position={[0, len / 2 + 0.75, 0]} castShadow>
          <cylinderGeometry args={[2.6, 2.75, 1.5, 48]} />
          <PlatedMaterial roughness={0.25} />
        </mesh>
      </Part>
      <Part id="negative-terminal">
        <mesh position={[0, -len / 2 - 0.15, 0]}>
          <cylinderGeometry args={[r - 0.7, r - 0.7, 0.3, 48]} />
          <PlatedMaterial roughness={0.4} />
        </mesh>
      </Part>
    </group>
  );
}

/* ---------- CR2032 coin cell ---------- */

export function CoinCellModel({ model }: { model: ComponentModel }) {
  const top = useMarking({
    lines: (model.marking ?? "+\nCR2032\n3V").split("\n"),
    width: 512,
    height: 512,
    color: "#4b5058",
    size: 0.13,
  });
  return (
    <group rotation={[0.55, 0, 0]} position={[0, 10, 0]}>
      <Part id="positive-face">
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[10, 10, 2.7, 96]} />
          <PlatedMaterial roughness={0.22} />
        </mesh>
        <mesh position={[0, 1.61, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[13, 13]} />
          <meshStandardMaterial map={top ?? undefined} transparent polygonOffset polygonOffsetFactor={-3} depthWrite={false} metalness={0.6} roughness={0.4} />
        </mesh>
      </Part>
      <Part id="gasket">
        <mesh position={[0, -1.2, 0]}>
          <cylinderGeometry args={[9.6, 9.6, 0.25, 96]} />
          <meshStandardMaterial color="#1a1a1c" roughness={0.9} />
        </mesh>
      </Part>
      <Part id="negative-face">
        <mesh position={[0, -1.45, 0]}>
          <cylinderGeometry args={[8.4, 8.4, 0.3, 96]} />
          <PlatedMaterial roughness={0.35} />
        </mesh>
      </Part>
    </group>
  );
}

/* ---------- Half-size solderless breadboard ---------- */

const PITCH = 2.54;
const COLS = 30;

function holeTexture(ctx: CanvasRenderingContext2D, w: number, h: number, cols: number, rows: number, groupEvery = 0) {
  const sx = w / cols;
  const sy = h / rows;
  ctx.fillStyle = "#26282c";
  for (let c = 0; c < cols; c++) {
    if (groupEvery && c % (groupEvery + 1) === groupEvery) continue;
    for (let r = 0; r < rows; r++) {
      const s = Math.min(sx, sy) * 0.42;
      ctx.fillRect(c * sx + sx / 2 - s / 2, r * sy + sy / 2 - s / 2, s, s);
    }
  }
}

function Clips({ positions, size }: { positions: V3[]; size: V3 }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const o = new Object3D();
    positions.forEach((p, i) => {
      o.position.set(...p);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [positions]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, positions.length]}>
      <boxGeometry args={size} />
      <PlatedMaterial roughness={0.35} />
    </instancedMesh>
  );
}

export function BreadboardModel() {
  const selected = useSelectedPart();
  const xray = selected === "spring-clips";
  const width = COLS * PITCH + 6;
  const stripDepth = 5 * PITCH;
  const gap = 2.6;
  const railDepth = 2 * PITCH;
  const H = 8.5;
  const stripZ = gap / 2 + stripDepth / 2;
  const railZ = gap / 2 + stripDepth + 3.2 + railDepth / 2;
  const depth = (railZ + railDepth / 2 + 2) * 2;

  const strip = useMarking({ lines: [], width: 1200, height: 200, draw: (ctx, w, h) => holeTexture(ctx, w, h, COLS, 5) });
  const rail = useMarking({
    lines: [],
    width: 1200,
    height: 120,
    draw: (ctx, w, h) => holeTexture(ctx, w, h, COLS, 2, 5),
  });
  const numbers = useMarking({
    lines: [],
    width: 1200,
    height: 60,
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#5a5f66";
      ctx.font = `600 ${h * 0.6}px ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let c = 1; c <= COLS; c++) if (c === 1 || c % 5 === 0) ctx.fillText(String(c), (c - 0.5) * (w / COLS), h / 2);
    },
  });
  const letters = (row: string): MarkingOptions => ({
      lines: [],
      width: 60,
      height: 200,
      draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
        ctx.fillStyle = "#5a5f66";
        ctx.font = `600 ${h * 0.13}px ui-sans-serif, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        row.split("").forEach((ch, i) => ctx.fillText(ch, w / 2, (i + 0.5) * (h / 5)));
      },
    });
  const lettersBack = useMarking(letters("jihgf"));
  const lettersFront = useMarking(letters("edcba"));

  const clipPositions = useMemo(() => {
    const out: V3[] = [];
    for (let c = 0; c < COLS; c++) {
      const x = (c - (COLS - 1) / 2) * PITCH;
      out.push([x, H - 4, stripZ], [x, H - 4, -stripZ]);
    }
    return out;
  }, [stripZ]);
  const railClips = useMemo<V3[]>(
    () => [railZ - PITCH / 2, railZ + PITCH / 2, -railZ - PITCH / 2, -railZ + PITCH / 2].map((z) => [0, H - 4, z]),
    [railZ],
  );

  const top = H + 0.01;
  return (
    <group>
      <mesh position={[0, H / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, H, depth]} />
        <meshPhysicalMaterial color="#f3f2ee" roughness={0.55} transparent opacity={xray ? 0.22 : 1} depthWrite={!xray} />
      </mesh>
      <Part id="center-gap">
        <mesh position={[0, H - 1.2, 0]}>
          <boxGeometry args={[width - 0.4, 2.42, gap]} />
          <meshStandardMaterial color="#d9d7d1" roughness={0.8} transparent opacity={xray ? 0.3 : 1} />
        </mesh>
      </Part>
      <Part id="terminal-strips">
        {[stripZ, -stripZ].map((z) => (
          <mesh key={z} position={[0, top, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[COLS * PITCH, stripDepth]} />
            <meshStandardMaterial map={strip ?? undefined} transparent roughness={0.8} polygonOffset polygonOffsetFactor={-2} depthWrite={false} />
          </mesh>
        ))}
      </Part>
      <Part id="power-rails">
        {[railZ, -railZ].map((z) => (
          <group key={z}>
            <mesh position={[0, top, z]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[COLS * PITCH, railDepth]} />
              <meshStandardMaterial map={rail ?? undefined} transparent roughness={0.8} polygonOffset polygonOffsetFactor={-2} depthWrite={false} />
            </mesh>
            {/* Red line beside the + rail (outer), blue beside the − rail (inner). */}
            {[
              { dz: Math.sign(z) * (railDepth / 2 + 0.9), color: "#d0312d" },
              { dz: -Math.sign(z) * (railDepth / 2 + 0.9), color: "#2a5bd7" },
            ].map(({ dz, color }) => (
              <mesh key={color} position={[0, top, z + dz]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[COLS * PITCH, 0.35]} />
                <meshStandardMaterial color={color} roughness={0.6} polygonOffset polygonOffsetFactor={-2} />
              </mesh>
            ))}
          </group>
        ))}
      </Part>
      <Part id="labels">
        {[stripZ + stripDepth / 2 + 1.4, -stripZ - stripDepth / 2 - 1.4].map((z) => (
          <mesh key={z} position={[0, top, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[COLS * PITCH, 1.3]} />
            <meshStandardMaterial map={numbers ?? undefined} transparent roughness={0.8} polygonOffset polygonOffsetFactor={-2} depthWrite={false} />
          </mesh>
        ))}
        {[
          { z: -stripZ, map: lettersBack },
          { z: stripZ, map: lettersFront },
        ].map(({ z, map }) => (
          <mesh key={z} position={[-(COLS * PITCH) / 2 - 1.4, top, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.3, stripDepth]} />
            <meshStandardMaterial map={map ?? undefined} transparent roughness={0.8} polygonOffset polygonOffsetFactor={-2} depthWrite={false} />
          </mesh>
        ))}
      </Part>
      <Part id="spring-clips">
        <Clips positions={clipPositions} size={[1.2, 3, stripDepth - 0.6]} />
        <Clips positions={railClips} size={[COLS * PITCH - 1, 3, 1.1]} />
      </Part>
    </group>
  );
}

/* ---------- Male-to-male jumper wire ---------- */

export function JumperWireModel({ model }: { model: ComponentModel }) {
  const ends: V3[] = [
    [-18, 14, 0],
    [18, 14, 0],
  ];
  return (
    <group>
      <Part id="insulation">
        <SmoothWire
          points={[[-18, 28.5, 0], [-18, 34, 0], [-12, 42, 0], [0, 44, 0], [12, 42, 0], [18, 34, 0], [18, 28.5, 0]]}
          radius={0.75}
          segments={120}
        >
          <meshPhysicalMaterial color={model.tint ?? "#e0442c"} roughness={0.4} clearcoat={0.5} />
        </SmoothWire>
      </Part>
      <Part id="housing">
        {ends.map(([x, y]) => (
          <RoundedBox key={x} args={[2.5, 14.5, 2.5]} radius={0.15} smoothness={2} position={[x, y + 7.25, 0]} castShadow>
            <MouldMaterial color="#1b1b1e" roughness={0.5} />
          </RoundedBox>
        ))}
      </Part>
      <Part id="pin">
        {ends.map(([x, y]) => (
          <mesh key={x} position={[x, y - 7, 0]} castShadow>
            <boxGeometry args={[0.64, 14, 0.64]} />
            <GoldMaterial />
          </mesh>
        ))}
      </Part>
    </group>
  );
}

/* ---------- 1 × 8 pin header, 2.54 mm pitch ---------- */

export function PinHeaderModel() {
  const n = 8;
  const y0 = 3;
  return (
    <group>
      <Part id="carrier">
        {Array.from({ length: n }, (_, i) => (
          <RoundedBox key={i} args={[2.5, 2.5, 2.5]} radius={0.12} smoothness={2} position={[(i - (n - 1) / 2) * PITCH, y0 + 1.25, 0]} castShadow>
            <MouldMaterial color="#1a1a1d" roughness={0.55} />
          </RoundedBox>
        ))}
      </Part>
      <Part id="mating-pins">
        {Array.from({ length: n }, (_, i) => (
          <mesh key={i} position={[(i - (n - 1) / 2) * PITCH, y0 + 2.5 + 3, 0]} castShadow>
            <boxGeometry args={[0.64, 6, 0.64]} />
            <GoldMaterial />
          </mesh>
        ))}
      </Part>
      <Part id="solder-tails">
        {Array.from({ length: n }, (_, i) => (
          <mesh key={i} position={[(i - (n - 1) / 2) * PITCH, y0 / 2, 0]} castShadow>
            <boxGeometry args={[0.64, y0, 0.64]} />
            <GoldMaterial />
          </mesh>
        ))}
      </Part>
    </group>
  );
}
