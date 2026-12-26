"use client";

import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from "react";
import { Color, type Group, type Material, type Mesh, type MeshStandardMaterial } from "three";
import type { ThreeEvent } from "@react-three/fiber";

type PartState = {
  selected: string | null;
  hovered: string | null;
  select: (part: string) => void;
  hover: (part: string | null) => void;
};

export const PartContext = createContext<PartState>({ selected: null, hovered: null, select: () => {}, hover: () => {} });

/** The currently selected part id, for models that change with selection (x-ray views). */
export function useSelectedPart(): string | null {
  return useContext(PartContext).selected;
}

const selectedGlow = new Color("#2f7bf6");
const hoverGlow = new Color("#7fb0ff");

type Saved = { emissive: Color; intensity: number };

function hasEmissive(m: Material): m is MeshStandardMaterial {
  return "emissive" in m && (m as MeshStandardMaterial).emissive instanceof Color;
}

/**
 * Wraps the meshes of one named part. Pointer and click events select it, and
 * the selected or hovered part glows. Clicks that end a drag are ignored so
 * orbiting does not change the selection.
 */
export function Part({ id, children }: { id: string; children: ReactNode }) {
  const { selected, hovered, select, hover } = useContext(PartContext);
  const ref = useRef<Group>(null);
  const isSelected = selected === id;
  const isHovered = hovered === id;

  useLayoutEffect(() => {
    ref.current?.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh) return;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of materials) {
        if (!hasEmissive(m)) continue;
        const saved = (m.userData.saved ??= { emissive: m.emissive.clone(), intensity: m.emissiveIntensity }) as Saved;
        if (isSelected) {
          m.emissive.copy(selectedGlow);
          m.emissiveIntensity = 0.55;
        } else if (isHovered) {
          m.emissive.copy(hoverGlow);
          m.emissiveIntensity = 0.3;
        } else {
          m.emissive.copy(saved.emissive);
          m.emissiveIntensity = saved.intensity;
        }
      }
    });
  });

  return (
    <group
      ref={ref}
      name={id}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        hover(id);
      }}
      onPointerOut={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        hover(null);
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (e.delta > 4) return;
        select(id);
      }}
    >
      {children}
    </group>
  );
}
