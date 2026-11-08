"use client";

import { useMemo } from "react";
import { CurvePath, LatheGeometry, LineCurve3, Shape, Vector2, Vector3, type Curve } from "three";
import { bandHex, encodeResistor, type TolerancePercent } from "@/domain/components/color-code";
import type { ComponentModel } from "@/domain/components/component-schema";
import { Part } from "../part";
import { CopperMaterial, MouldMaterial, PaintMaterial, PlatedMaterial, useMarking, Wire } from "../kit";

/* ---------- Resistor (axial, 1/4 W size) ---------- */

/** Dog-bone body profile: [radius, position along the axis]. */
const resistorProfile: [number, number][] = [
  [0, -3.2],
  [0.75, -3.17],
  [1.12, -3.02],
  [1.27, -2.7],
  [1.27, -2.05],
  [1.12, -1.75],
  [1.05, -1.5],
  [1.05, 1.5],
  [1.12, 1.75],
  [1.27, 2.05],
  [1.27, 2.7],
  [1.12, 3.02],
  [0.75, 3.17],
  [0, 3.2],
];

function profileRadius(y: number): number {
  for (let i = 1; i < resistorProfile.length; i++) {
    const [r0, y0] = resistorProfile[i - 1]!;
    const [r1, y1] = resistorProfile[i]!;
    if (y >= y0 && y <= y1) return y1 === y0 ? r1 : r0 + ((r1 - r0) * (y - y0)) / (y1 - y0);
  }
  return 0;
}

function bandGeometry(y0: number, y1: number): LatheGeometry {
  const pts: Vector2[] = [];
  for (let i = 0; i <= 8; i++) {
    const y = y0 + ((y1 - y0) * i) / 8;
    pts.push(new Vector2(profileRadius(y) * 1.012 + 0.004, y));
  }
  return new LatheGeometry(pts, 64);
}

export function ResistorModel({ model }: { model: ComponentModel }) {
  const { ohms, tolerancePercent } = model.resistor!;
  const code = encodeResistor(ohms, tolerancePercent as TolerancePercent, 4);
  const body = useMemo(() => new LatheGeometry(resistorProfile.map(([r, y]) => new Vector2(r, y)), 64), []);
  const bands = useMemo(
    () => ({
      "band-1": bandGeometry(-2.62, -2.2),
      "band-2": bandGeometry(-1.25, -0.8),
      "band-multiplier": bandGeometry(-0.25, 0.2),
      "band-tolerance": bandGeometry(2.15, 2.6),
    }),
    [],
  );
  const colors = { "band-1": code.digits[0]!, "band-2": code.digits[1]!, "band-multiplier": code.multiplier, "band-tolerance": code.tolerance };
  const h = 3.5;
  const metallic = (c: string) => c === "gold" || c === "silver";
  return (
    <group>
      <group position={[0, h, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <Part id="body">
          <mesh geometry={body} castShadow>
            <PaintMaterial color={model.tint ?? "#d9c49a"} />
          </mesh>
        </Part>
        {(Object.keys(bands) as (keyof typeof bands)[]).map((id) => (
          <Part key={id} id={id}>
            <mesh geometry={bands[id]}>
              <meshPhysicalMaterial
                color={bandHex[colors[id]]}
                metalness={metallic(colors[id]) ? 0.8 : 0}
                roughness={metallic(colors[id]) ? 0.35 : 0.5}
                clearcoat={0.5}
              />
            </mesh>
          </Part>
        ))}
      </group>
      <Part id="leads">
        <Wire points={[[-3.1, h, 0], [-6, h, 0], [-6, 0, 0]]} radius={0.3} />
        <Wire points={[[3.1, h, 0], [6, h, 0], [6, 0, 0]]} radius={0.3} />
      </Part>
    </group>
  );
}

/* ---------- Ceramic disc capacitor ---------- */

export function CeramicCapacitorModel({ model }: { model: ComponentModel }) {
  const marking = useMarking({ lines: [model.marking ?? "104"], width: 256, height: 128, color: "#2b2118", size: 0.6 });
  const cy = 9;
  return (
    <group>
      <Part id="coating">
        <mesh position={[0, cy, 0]} scale={[4.2, 4.2, 1.35]} castShadow>
          <sphereGeometry args={[1, 64, 32]} />
          <PaintMaterial color={model.tint ?? "#d9852b"} roughness={0.55} />
        </mesh>
        {/* Coating flows a little way down each lead. */}
        {[-1.27, 1.27].map((x) => (
          <mesh key={x} position={[x, cy - 4.1, 0]} castShadow>
            <sphereGeometry args={[0.55, 24, 16]} />
            <PaintMaterial color={model.tint ?? "#d9852b"} roughness={0.55} />
          </mesh>
        ))}
      </Part>
      <Part id="marking">
        <mesh position={[0, cy + 0.3, 1.37]}>
          <planeGeometry args={[2.6, 1.3]} />
          <meshStandardMaterial map={marking ?? undefined} transparent polygonOffset polygonOffsetFactor={-4} depthWrite={false} roughness={0.8} />
        </mesh>
      </Part>
      <Part id="leads">
        <Wire points={[[-1.27, cy - 3.5, 0], [-1.27, cy - 6, 0], [-2.54, cy - 7.2, 0], [-2.54, 0, 0]]} radius={0.28} bend={0.6} />
        <Wire points={[[1.27, cy - 3.5, 0], [1.27, cy - 6, 0], [2.54, cy - 7.2, 0], [2.54, 0, 0]]} radius={0.28} bend={0.6} />
      </Part>
    </group>
  );
}

/* ---------- Aluminium electrolytic capacitor (radial) ---------- */

export function ElectrolyticCapacitorModel({ model }: { model: ComponentModel }) {
  const r = 3.15;
  const height = 11;
  const base = 4.5;
  const sleeveText = useMarking({
    lines: [model.marking ?? "100µF 25V"],
    width: 1024,
    height: 512,
    background: model.tint ?? "#1d2f5e",
    color: "#e8edf5",
    size: 0.09,
    draw: (ctx, w, h) => {
      ctx.save();
      ctx.translate(w * 0.32, h / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("105°C", 0, 0);
      ctx.restore();
    },
  });
  const stripe = useMarking({
    lines: [],
    width: 128,
    height: 512,
    background: "#c9d3e3",
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#1d2f5e";
      for (let y = h * 0.12; y < h * 0.95; y += h * 0.16) ctx.fillRect(w * 0.3, y, w * 0.4, h * 0.035);
    },
  });
  const stripeArc = 1.1;
  return (
    <group>
      <group position={[0, base, 0]}>
        <Part id="sleeve">
          <mesh position={[0, height / 2, 0]} castShadow>
            <cylinderGeometry args={[r, r, height - 0.6, 64, 1, true, Math.PI / 2 + stripeArc / 2, Math.PI * 2 - stripeArc]} />
            <meshPhysicalMaterial map={sleeveText ?? undefined} roughness={0.35} clearcoat={0.8} side={2} />
          </mesh>
          <mesh position={[0, height - 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r - 0.3, 0.32, 16, 64]} />
            <meshPhysicalMaterial color={model.tint ?? "#1d2f5e"} roughness={0.35} clearcoat={0.8} />
          </mesh>
          <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r - 0.3, 0.32, 16, 64]} />
            <meshPhysicalMaterial color={model.tint ?? "#1d2f5e"} roughness={0.35} clearcoat={0.8} />
          </mesh>
        </Part>
        <Part id="negative-stripe">
          <mesh position={[0, height / 2, 0]}>
            <cylinderGeometry args={[r, r, height - 0.6, 24, 1, true, Math.PI / 2 - stripeArc / 2, stripeArc]} />
            <meshPhysicalMaterial map={stripe ?? undefined} roughness={0.35} clearcoat={0.8} side={2} />
          </mesh>
        </Part>
        <Part id="vent">
          <mesh position={[0, height - 0.15, 0]}>
            <cylinderGeometry args={[r - 0.55, r - 0.55, 0.2, 64]} />
            <PlatedMaterial roughness={0.4} />
          </mesh>
          {[0, Math.PI / 3, -Math.PI / 3].map((a) => (
            <mesh key={a} position={[0, height - 0.04, 0]} rotation={[0, a, 0]}>
              <boxGeometry args={[(r - 0.9) * 2, 0.06, 0.18]} />
              <meshStandardMaterial color="#6d7178" metalness={0.6} roughness={0.6} />
            </mesh>
          ))}
        </Part>
        <Part id="bung">
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[r - 0.45, r - 0.45, 0.4, 48]} />
            <meshStandardMaterial color="#2a2a2c" roughness={0.9} />
          </mesh>
        </Part>
      </group>
      {/* The negative lead sits under the stripe, which faces +x. */}
      <Part id="lead-positive">
        <Wire points={[[-1.25, base, 0], [-1.25, -2, 0]]} radius={0.3} />
      </Part>
      <Part id="lead-negative">
        <Wire points={[[1.25, base, 0], [1.25, 0, 0]]} radius={0.3} />
      </Part>
    </group>
  );
}

/* ---------- Radial drum-core inductor ---------- */

function helix(radius: number, y0: number, y1: number, turns: number): Curve<Vector3> {
  const path = new CurvePath<Vector3>();
  const steps = turns * 40;
  let prev = new Vector3(radius, y0, 0);
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    const p = new Vector3(Math.cos(a) * radius, y0 + (y1 - y0) * t, Math.sin(a) * radius);
    path.add(new LineCurve3(prev, p));
    prev = p;
  }
  return path;
}

export function InductorModel() {
  const base = 3;
  const core = useMemo(
    () =>
      new LatheGeometry(
        [
          [0, 0],
          [3.8, 0],
          [4, 0.2],
          [4, 1],
          [3.8, 1.2],
          [2.1, 1.2],
          [2.1, 6.8],
          [3.8, 6.8],
          [4, 7],
          [4, 7.8],
          [3.8, 8],
          [0, 8],
        ].map(([r, y]) => new Vector2(r!, y!)),
        64,
      ),
    [],
  );
  const layers = useMemo(() => [helix(2.35, 1.45, 6.55, 12), helix(2.82, 6.55, 1.45, 12), helix(3.29, 1.45, 6.55, 12)], []);
  return (
    <group>
      <group position={[0, base, 0]}>
        <Part id="core">
          <mesh geometry={core} castShadow>
            <meshStandardMaterial color="#3a3836" roughness={0.75} metalness={0.1} />
          </mesh>
        </Part>
        <Part id="winding">
          {layers.map((curve, i) => (
            <mesh key={i} castShadow>
              <tubeGeometry args={[curve, 480, 0.23, 8, false]} />
              <CopperMaterial />
            </mesh>
          ))}
        </Part>
      </group>
      <Part id="leads">
        <Wire points={[[-2.5, base, 0], [-2.5, 0, 0]]} radius={0.3} />
        <Wire points={[[2.5, base, 0], [2.5, 0, 0]]} radius={0.3} />
      </Part>
    </group>
  );
}

/* ---------- Rotary potentiometer (16 mm style) ---------- */

function knurledShape(radius: number, teeth: number): Shape {
  const s = new Shape();
  for (let i = 0; i <= teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? radius : radius * 0.93;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  return s;
}

export function PotentiometerModel() {
  const cy = 12;
  const knurl = useMemo(() => knurledShape(3, 18), []);
  return (
    <group>
      <group position={[0, cy, 0]}>
        <Part id="housing">
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -1.5]} castShadow>
            <cylinderGeometry args={[8, 8, 3, 64]} />
            <PlatedMaterial roughness={0.45} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -4]} castShadow>
            <cylinderGeometry args={[8, 8, 2, 64]} />
            <MouldMaterial color="#2a2b2e" />
          </mesh>
        </Part>
        <Part id="bushing">
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 3.5]} castShadow>
            <cylinderGeometry args={[3.5, 3.5, 7, 48]} />
            <PlatedMaterial roughness={0.35} />
          </mesh>
          {Array.from({ length: 12 }, (_, i) => (
            <mesh key={i} position={[0, 0, 0.6 + i * 0.55]}>
              <torusGeometry args={[3.5, 0.08, 6, 48]} />
              <PlatedMaterial roughness={0.35} />
            </mesh>
          ))}
        </Part>
        <Part id="shaft">
          <mesh position={[0, 0, 7]} castShadow>
            <extrudeGeometry args={[knurl, { depth: 9, bevelEnabled: true, bevelSize: 0.2, bevelThickness: 0.2, bevelSegments: 2 }]} />
            <PlatedMaterial roughness={0.3} />
          </mesh>
        </Part>
      </group>
      {[
        { id: "pin-1", x: -5 },
        { id: "pin-wiper", x: 0 },
        { id: "pin-3", x: 5 },
      ].map(({ id, x }) => (
        <Part key={id} id={id}>
          <mesh position={[x, cy - 9.5, -3.5]} castShadow>
            <boxGeometry args={[1.6, 7, 0.4]} />
            <PlatedMaterial roughness={0.3} />
          </mesh>
          <mesh position={[x, cy - 6.5, -3.5]} castShadow>
            <boxGeometry args={[2.2, 2, 0.4]} />
            <PlatedMaterial roughness={0.3} />
          </mesh>
        </Part>
      ))}
    </group>
  );
}

/* ---------- Quartz crystal, HC-49/US ---------- */

function stadium(width: number, depth: number): Shape {
  const r = depth / 2;
  const s = new Shape();
  s.moveTo(-width / 2 + r, -r);
  s.lineTo(width / 2 - r, -r);
  s.absarc(width / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(-width / 2 + r, r);
  s.absarc(-width / 2 + r, 0, r, Math.PI / 2, (3 * Math.PI) / 2, false);
  return s;
}

export function CrystalModel({ model }: { model: ComponentModel }) {
  const outline = useMemo(() => stadium(10.9, 4.6), []);
  const base = useMemo(() => stadium(11.3, 5), []);
  const marking = useMarking({ lines: [model.marking ?? "16.000"], width: 512, height: 128, color: "#2a2c30", size: 0.55 });
  const y0 = 4;
  return (
    <group>
      <group position={[0, y0, 0]}>
        <Part id="base">
          <mesh rotation={[-Math.PI / 2, 0, 0]} castShadow>
            <extrudeGeometry args={[base, { depth: 0.5, bevelEnabled: false }]} />
            <PlatedMaterial roughness={0.5} />
          </mesh>
        </Part>
        <Part id="can">
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.5, 0]} castShadow>
            <extrudeGeometry args={[outline, { depth: 3, bevelEnabled: true, bevelSize: 0.25, bevelThickness: 0.3, bevelSegments: 4 }]} />
            <PlatedMaterial roughness={0.22} />
          </mesh>
        </Part>
        <Part id="marking">
          <mesh position={[0, 2.2, 2.62]}>
            <planeGeometry args={[7, 1.75]} />
            <meshStandardMaterial map={marking ?? undefined} transparent polygonOffset polygonOffsetFactor={-4} depthWrite={false} roughness={0.6} />
          </mesh>
        </Part>
      </group>
      <Part id="leads">
        <Wire points={[[-2.44, y0, 0], [-2.44, 0, 0]]} radius={0.22} />
        <Wire points={[[2.44, y0, 0], [2.44, 0, 0]]} radius={0.22} />
      </Part>
    </group>
  );
}
