"use client";

import { RoundedBox } from "@react-three/drei";
import type { ComponentModel } from "@/domain/components/component-schema";
import { Part } from "../part";
import { Label, LeadMaterial, MouldMaterial } from "../kit";

/**
 * Pin positions for an 8-pin package seen from above with pin 1 at the
 * front left (notch or dot on the left, -x). Pins count anticlockwise:
 * 1–4 along the front (+z) from left to right, 5–8 along the back from right to left.
 */
function pinPosition(pin: number, pitch: number): { x: number; side: 1 | -1 } {
  if (pin <= 4) return { x: (pin - 2.5) * pitch, side: 1 };
  return { x: (2.5 - (pin - 4)) * pitch, side: -1 };
}

const pinIds = ["pin-1", "pin-2", "pin-3", "pin-4", "pin-5", "pin-6", "pin-7", "pin-8"] as const;

/* ---------- DIP-8 (e.g. NE555) ---------- */

export function Dip8Model({ model }: { model: ComponentModel }) {
  const y0 = 4.2;
  const bodyH = 3.3;
  const lines = (model.marking ?? "NE555P").split("\n");
  return (
    <group>
      <Part id="body">
        <RoundedBox args={[9.8, bodyH, 6.35]} radius={0.3} smoothness={3} position={[0, y0 + bodyH / 2, 0]} castShadow>
          <MouldMaterial color="#1a1a1d" roughness={0.65} />
        </RoundedBox>
        <Label position={[0.6, y0 + bodyH + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} size={[6.5, 3.2]} marking={{ lines, width: 512, height: 256, color: "#cfcfcf", size: 0.26 }} />
      </Part>
      <Part id="notch">
        {/* A dark half-moon on the top face and the end face, where the moulding is recessed. */}
        <mesh position={[-4.89, y0 + bodyH + 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.9, 32, -Math.PI / 2, Math.PI]} />
          <meshStandardMaterial color="#09090a" roughness={0.95} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
        <mesh position={[-4.91, y0 + bodyH, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <circleGeometry args={[0.9, 32, Math.PI, Math.PI]} />
          <meshStandardMaterial color="#09090a" roughness={0.95} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
      </Part>
      <Part id="pin-1-dot">
        <mesh position={[-3.6, y0 + bodyH + 0.012, 2]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.45, 32]} />
          <meshStandardMaterial color="#0e0e10" roughness={0.95} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
      </Part>
      {pinIds.map((id, i) => {
        const { x, side } = pinPosition(i + 1, 2.54);
        return (
          <Part key={id} id={id}>
            {/* Shoulder leaving the body, then the wide upper part and the narrow tip. */}
            <mesh position={[x, y0 + 1.2, side * 3.45]} castShadow>
              <boxGeometry args={[1.5, 0.25, 0.6]} />
              <LeadMaterial />
            </mesh>
            <mesh position={[x, y0 + 0.1, side * 3.75]} castShadow>
              <boxGeometry args={[1.5, 2.4, 0.25]} />
              <LeadMaterial />
            </mesh>
            <mesh position={[x, y0 - 2.6, side * 3.75]} castShadow>
              <boxGeometry args={[0.5, 3.2, 0.25]} />
              <LeadMaterial />
            </mesh>
          </Part>
        );
      })}
    </group>
  );
}

/* ---------- SOIC-8 SPI flash ---------- */

export function Soic8Model({ model }: { model: ComponentModel }) {
  const bodyH = 1.45;
  const y0 = 0.15;
  const lines = (model.marking ?? "W25Q32JV").split("\n");
  return (
    <group>
      <Part id="body">
        <RoundedBox args={[4.9, bodyH, 3.9]} radius={0.12} smoothness={2} position={[0, y0 + bodyH / 2, 0]} castShadow>
          <MouldMaterial color="#1b1b1e" roughness={0.6} />
        </RoundedBox>
        <Label position={[0.25, y0 + bodyH + 0.006, -0.1]} rotation={[-Math.PI / 2, 0, 0]} size={[4, 2]} marking={{ lines, width: 512, height: 256, color: "#cdcdcd", size: 0.26 }} />
      </Part>
      <Part id="pin-1-dot">
        <mesh position={[-1.85, y0 + bodyH + 0.008, 1.3]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.28, 24]} />
          <meshStandardMaterial color="#0d0d0f" roughness={0.95} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
      </Part>
      {pinIds.map((id, i) => {
        const { x, side } = pinPosition(i + 1, 1.27);
        return (
          <Part key={id} id={id}>
            {/* Gull-wing lead: out from the body, down, then a flat foot. */}
            <mesh position={[x, y0 + 0.75, side * 2.2]} castShadow>
              <boxGeometry args={[0.42, 0.2, 0.5]} />
              <LeadMaterial />
            </mesh>
            <mesh position={[x, y0 + 0.4, side * 2.5]} rotation={[side * 0.45, 0, 0]} castShadow>
              <boxGeometry args={[0.42, 0.75, 0.2]} />
              <LeadMaterial />
            </mesh>
            <mesh position={[x, y0 + 0.02, side * 2.85]} castShadow>
              <boxGeometry args={[0.42, 0.2, 0.7]} />
              <LeadMaterial />
            </mesh>
          </Part>
        );
      })}
    </group>
  );
}
