"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import {
  CanvasTexture,
  CatmullRomCurve3,
  CurvePath,
  LineCurve3,
  Object3D,
  QuadraticBezierCurve3,
  SRGBColorSpace,
  Vector3,
  type Curve,
  type InstancedMesh,
} from "three";

/**
 * Shared materials, geometry helpers and printed-marking textures for the
 * procedural component models. Units are millimetres.
 */

export type V3 = [number, number, number];

/** Tinned copper or steel lead wire. */
export function LeadMaterial() {
  return <meshStandardMaterial color="#d3d6da" metalness={1} roughness={0.28} />;
}

/** Gold-plated contact. */
export function GoldMaterial() {
  return <meshStandardMaterial color="#e2b65a" metalness={1} roughness={0.25} />;
}

/** Bright nickel or tin plated sheet metal. */
export function PlatedMaterial({ roughness = 0.3 }: { roughness?: number }) {
  return <meshStandardMaterial color="#c4c8cd" metalness={1} roughness={roughness} />;
}

/** Moulded epoxy or plastic. */
export function MouldMaterial({ color = "#1c1c1f", roughness = 0.6, clearcoat = 0 }: { color?: string; roughness?: number; clearcoat?: number }) {
  return <meshPhysicalMaterial color={color} roughness={roughness} clearcoat={clearcoat} clearcoatRoughness={0.4} />;
}

/** Glossy paint or lacquer, e.g. a resistor body. */
export function PaintMaterial({ color, roughness = 0.45 }: { color: string; roughness?: number }) {
  return <meshPhysicalMaterial color={color} roughness={roughness} clearcoat={0.6} clearcoatRoughness={0.35} />;
}

/** Enamelled copper magnet wire. */
export function CopperMaterial() {
  return <meshPhysicalMaterial color="#b8652d" metalness={1} roughness={0.25} clearcoat={1} clearcoatRoughness={0.1} />;
}

/**
 * A path through `points` with straight runs and rounded corners of radius
 * `bend`, like a lead formed with pliers.
 */
export function bentPath(points: V3[], bend = 0.8): Curve<Vector3> {
  const v = points.map((p) => new Vector3(...p));
  const path = new CurvePath<Vector3>();
  let start = v[0]!.clone();
  for (let i = 1; i < v.length - 1; i++) {
    const corner = v[i]!;
    const inDir = corner.clone().sub(v[i - 1]!).normalize();
    const outDir = v[i + 1]!.clone().sub(corner).normalize();
    const r = Math.min(bend, corner.distanceTo(v[i - 1]!) / 2, corner.distanceTo(v[i + 1]!) / 2);
    const a = corner.clone().addScaledVector(inDir, -r);
    const b = corner.clone().addScaledVector(outDir, r);
    path.add(new LineCurve3(start, a));
    path.add(new QuadraticBezierCurve3(a, corner.clone(), b));
    start = b;
  }
  path.add(new LineCurve3(start, v[v.length - 1]!));
  return path;
}

/** A round wire along a bent path. */
export function Wire({ points, radius = 0.3, bend = 0.8, children }: { points: V3[]; radius?: number; bend?: number; children?: React.ReactNode }) {
  const curve = useMemo(() => bentPath(points, bend), [points, bend]);
  return (
    <mesh castShadow>
      <tubeGeometry args={[curve, 96, radius, 12, false]} />
      {children ?? <LeadMaterial />}
    </mesh>
  );
}

/** A smooth wire through points, e.g. a bond wire or a jumper cable. */
export function SmoothWire({ points, radius, segments = 80, children }: { points: V3[]; radius: number; segments?: number; children: React.ReactNode }) {
  const curve = useMemo(() => new CatmullRomCurve3(points.map((p) => new Vector3(...p))), [points]);
  return (
    <mesh castShadow>
      <tubeGeometry args={[curve, segments, radius, 12, false]} />
      {children}
    </mesh>
  );
}

export type MarkingOptions = {
  lines: string[];
  width?: number;
  height?: number;
  background?: string;
  color?: string;
  /** Font size as a fraction of the canvas height. */
  size?: number;
  font?: string;
  /** Draws extra shapes after the text. */
  draw?: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
};

/** Draws text (and optional shapes) on a canvas and returns it as a texture. */
export function useMarking({
  lines,
  width = 512,
  height = 256,
  background = "transparent",
  color = "#e9e9e9",
  size = 0.28,
  font = "600 {px}px ui-sans-serif, system-ui, sans-serif",
  draw,
}: MarkingOptions): CanvasTexture | null {
  const key = JSON.stringify([lines, width, height, background, color, size, font]);
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    if (background !== "transparent") {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, width, height);
    }
    const px = Math.round(height * size);
    ctx.font = font.replace("{px}", String(px));
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const gap = px * 1.15;
    const top = height / 2 - ((lines.length - 1) * gap) / 2;
    lines.forEach((line, i) => ctx.fillText(line, width / 2, top + i * gap));
    draw?.(ctx, width, height);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
    // `draw` is defined inline by callers; the key captures everything that changes the result.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

/** A flat printed label: a plane with a transparent marking texture. */
export function Label({
  position,
  rotation = [0, 0, 0],
  size,
  marking,
}: {
  position: V3;
  rotation?: V3;
  size: [number, number];
  marking: MarkingOptions;
}) {
  const map = useMarking(marking);
  if (!map) return null;
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshStandardMaterial map={map} transparent roughness={0.7} polygonOffset polygonOffsetFactor={-2} depthWrite={false} />
    </mesh>
  );
}

/** Many identical boxes in one draw call, e.g. header pins or breadboard clips. */
export function BoxInstances({ positions, size, children }: { positions: V3[]; size: V3; children: React.ReactNode }) {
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
    mesh.computeBoundingBox();
  }, [positions]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, positions.length]} castShadow>
      <boxGeometry args={size} />
      {children}
    </instancedMesh>
  );
}
