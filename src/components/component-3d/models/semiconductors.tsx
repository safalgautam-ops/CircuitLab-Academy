"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { LatheGeometry, Path, Shape, Vector2 } from "three";
import type { ComponentModel } from "@/domain/components/component-schema";
import { Part } from "../part";
import { Label, LeadMaterial, MouldMaterial, PlatedMaterial, SmoothWire, Wire, type V3 } from "../kit";

/* ---------- Rectifier diode, DO-41 ---------- */

export function DiodeModel() {
  const h = 3.5;
  const body = useMemo(() => {
    const pts: [number, number][] = [[0, -2.6], [0.9, -2.58], [1.25, -2.45], [1.35, -2.2], [1.35, 2.2], [1.25, 2.45], [0.9, 2.58], [0, 2.6]];
    return new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), 64);
  }, []);
  const band = useMemo(() => new LatheGeometry([new Vector2(1.37, 1.3), new Vector2(1.37, 2.15)], 64), []);
  return (
    <group>
      {/* Lathe axis is local y; rotating -90° about z lays it along +x, so the band ends up on the right. */}
      <group position={[0, h, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <Part id="body">
          <mesh geometry={body} castShadow>
            <MouldMaterial color="#141416" roughness={0.5} clearcoat={0.3} />
          </mesh>
        </Part>
        <Part id="cathode-band">
          <mesh geometry={band}>
            <meshStandardMaterial color="#b9bcc2" roughness={0.45} metalness={0.2} side={2} />
          </mesh>
        </Part>
      </group>
      <Part id="lead-anode">
        <Wire points={[[-2.5, h, 0], [-6, h, 0], [-6, 0, 0]]} radius={0.4} />
      </Part>
      <Part id="lead-cathode">
        <Wire points={[[2.5, h, 0], [6, h, 0], [6, 0, 0]]} radius={0.4} />
      </Part>
    </group>
  );
}

/* ---------- 5 mm through-hole LED ---------- */

export function LedModel({ model }: { model: ComponentModel }) {
  const tint = model.tint ?? "#ff2a1a";
  const y0 = 14;
  const lens = useMemo(() => {
    const pts: Vector2[] = [new Vector2(0, 1), new Vector2(2.5, 1)];
    for (let i = 0; i <= 16; i++) {
      const a = (i / 16) * (Math.PI / 2);
      pts.push(new Vector2(2.5 * Math.cos(a), 5.8 + 2.5 * Math.sin(a)));
    }
    return new LatheGeometry(pts, 64);
  }, []);
  /** Flange ring with the flat on the cathode (+x) side. */
  const flange = useMemo(() => {
    const r = 2.9;
    const cut = 2.45;
    const a = Math.acos(cut / r);
    const s = new Shape();
    s.moveTo(cut, -Math.sin(a) * r);
    s.lineTo(cut, Math.sin(a) * r);
    s.absarc(0, 0, r, a, Math.PI * 2 - a, false);
    return s;
  }, []);
  const flatWidth = 2 * Math.sqrt(2.9 ** 2 - 2.45 ** 2);
  const cup = useMemo(() => new LatheGeometry([new Vector2(0.2, 0), new Vector2(0.45, 0.02), new Vector2(0.8, 0.6), new Vector2(0.85, 0.62)], 48), []);
  const dieTop: V3 = [0.95, y0 + 3.98, 0];
  return (
    <group>
      <group position={[0, y0, 0]}>
        <Part id="lens">
          <mesh geometry={lens} renderOrder={2}>
            <meshPhysicalMaterial color="#ff9c90" transmission={1} thickness={1.5} roughness={0.06} ior={1.5} attenuationColor={tint} attenuationDistance={9} clearcoat={1} transparent opacity={0.98} />
          </mesh>
        </Part>
        <Part id="flat">
          <mesh position={[2.46, 0.5, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[flatWidth, 1]} />
            <meshPhysicalMaterial color={tint} transmission={0.6} roughness={0.25} thickness={1} side={2} />
          </mesh>
        </Part>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <extrudeGeometry args={[flange, { depth: 1, bevelEnabled: false }]} />
          <meshPhysicalMaterial color={tint} transmission={0.85} thickness={1} roughness={0.15} ior={1.5} />
        </mesh>
      </group>
      {/* Inside the epoxy: the cathode anvil with its reflector cup, and the thinner anode post. */}
      <Part id="reflector-cup">
        <mesh position={[0.95, y0 + 0.5 + 1.6, 0]} castShadow>
          <boxGeometry args={[1.5, 3.2, 0.45]} />
          <PlatedMaterial roughness={0.2} />
        </mesh>
        <mesh geometry={cup} position={[0.95, y0 + 3.7, 0]}>
          <meshStandardMaterial color="#e3e6ea" metalness={1} roughness={0.12} side={2} />
        </mesh>
      </Part>
      <Part id="die">
        <mesh position={[0.95, y0 + 3.86, 0]}>
          <boxGeometry args={[0.3, 0.22, 0.3]} />
          <meshStandardMaterial color="#5a1a12" emissive={tint} emissiveIntensity={1.4} roughness={0.4} />
        </mesh>
      </Part>
      <Part id="post">
        <mesh position={[-1.27, y0 + 0.5 + 1.5, 0]} castShadow>
          <boxGeometry args={[0.7, 3, 0.45]} />
          <PlatedMaterial roughness={0.2} />
        </mesh>
      </Part>
      <Part id="bond-wire">
        <SmoothWire points={[dieTop, [0.3, y0 + 4.9, 0], [-0.8, y0 + 4.6, 0], [-1.2, y0 + 3.5, 0]]} radius={0.03}>
          <meshStandardMaterial color="#e8c46a" metalness={1} roughness={0.2} />
        </SmoothWire>
      </Part>
      <Part id="lead-anode">
        <Wire points={[[-1.27, y0 + 0.5, 0], [-1.27, 0, 0]]} radius={0.25} />
      </Part>
      <Part id="lead-cathode">
        <Wire points={[[1.27, y0 + 0.5, 0], [1.27, 2, 0]]} radius={0.25} />
      </Part>
    </group>
  );
}

/* ---------- Small-signal transistor, TO-92 ---------- */

export function To92Model({ model }: { model: ComponentModel }) {
  const y0 = 12;
  const r = 2.3;
  const c = 1.3;
  const shape = useMemo(() => {
    const half = Math.sqrt(r * r - c * c);
    const a = Math.asin(-c / r);
    const s = new Shape();
    s.moveTo(-half, -c);
    s.lineTo(half, -c);
    s.absarc(0, 0, r, a, Math.PI - a, false);
    return s;
  }, []);
  // Rotating -90° about x maps shape y to world -z, so the flat (shape y = -c) faces +z.
  const pins: { id: string; x: number; spread: number }[] = [
    { id: "pin-emitter", x: -1.27, spread: -2.54 },
    { id: "pin-base", x: 0, spread: 0 },
    { id: "pin-collector", x: 1.27, spread: 2.54 },
  ];
  const lines = (model.marking ?? "2N\n3904").split("\n");
  return (
    <group>
      <Part id="body">
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y0, 0]} castShadow>
          <extrudeGeometry args={[shape, { depth: 4.8, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.15, bevelSegments: 3 }]} />
          <MouldMaterial color="#17171a" roughness={0.55} />
        </mesh>
      </Part>
      <Part id="flat-face">
        <Label position={[0, y0 + 2.4, c + 0.13]} size={[3.4, 4]} marking={{ lines, width: 256, height: 300, color: "#d8d8d8", size: 0.22 }} />
        <mesh position={[0, y0 + 2.4, c + 0.12]}>
          <planeGeometry args={[3.7, 4.6]} />
          <MouldMaterial color="#1b1b1e" roughness={0.6} />
        </mesh>
      </Part>
      {pins.map(({ id, x, spread }) => (
        <Part key={id} id={id}>
          <Wire points={[[x, y0, 0], [x, y0 - 2.5, 0], [spread, y0 - 4, 0], [spread, 0, 0]]} radius={0.23} bend={0.5} />
        </Part>
      ))}
    </group>
  );
}

/* ---------- TO-220 package: power MOSFET and linear regulator ---------- */

type To220Parts = { pins: [string, string, string]; marking: string };

function To220({ parts, marking }: { parts: To220Parts["pins"]; marking: string }) {
  const y0 = 14;
  const tab = useMemo(() => {
    const s = new Shape();
    s.moveTo(-5.05, 0);
    s.lineTo(5.05, 0);
    s.lineTo(5.05, 15.6);
    s.lineTo(-5.05, 15.6);
    s.lineTo(-5.05, 0);
    const hole = new Path();
    hole.absarc(0, 12.8, 1.8, 0, Math.PI * 2, true);
    s.holes.push(hole);
    return s;
  }, []);
  const lines = marking.match(/.{1,8}/g) ?? [];
  return (
    <group>
      <Part id="tab">
        <mesh position={[0, y0, -1.3]} castShadow>
          <extrudeGeometry args={[tab, { depth: 1.3, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 1, curveSegments: 48 }]} />
          <PlatedMaterial roughness={0.22} />
        </mesh>
      </Part>
      <Part id="mounting-hole">
        <mesh position={[0, y0 + 12.8, -0.65]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.79, 1.79, 1.45, 48, 1, true]} />
          <meshStandardMaterial color="#8d939b" metalness={1} roughness={0.45} side={2} />
        </mesh>
      </Part>
      <Part id="body">
        <RoundedBox args={[10.1, 9.2, 3.3]} radius={0.35} smoothness={3} position={[0, y0 + 4.6, 1.55]} castShadow>
          <MouldMaterial color="#18181b" roughness={0.6} />
        </RoundedBox>
        <Label position={[0, y0 + 5.2, 3.21]} size={[8.4, 4.2]} marking={{ lines, width: 512, height: 256, color: "#d6d6d6", size: 0.24 }} />
      </Part>
      {parts.map((id, i) => {
        const x = (i - 1) * 2.54;
        return (
          <Part key={id} id={id}>
            <mesh position={[x, y0 - 1.6, 0.6]} castShadow>
              <boxGeometry args={[1.45, 3.2, 0.5]} />
              <LeadMaterial />
            </mesh>
            <mesh position={[x, y0 - 3.2 - 5.4, 0.6]} castShadow>
              <boxGeometry args={[0.8, 10.8, 0.5]} />
              <LeadMaterial />
            </mesh>
          </Part>
        );
      })}
    </group>
  );
}

export function MosfetModel({ model }: { model: ComponentModel }) {
  return <To220 parts={["pin-gate", "pin-drain", "pin-source"]} marking={model.marking ?? "IRLZ44N"} />;
}

export function RegulatorModel({ model }: { model: ComponentModel }) {
  return <To220 parts={["pin-input", "pin-ground", "pin-output"]} marking={model.marking ?? "LM7805"} />;
}
