"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Bounds, Center, ContactShadows, OrbitControls, useBounds } from "@react-three/drei";
import { ACESFilmicToneMapping, Box3, PMREMGenerator, Vector3 } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { ComponentModel } from "@/domain/components/component-schema";
import { models } from "./models";
import { PartContext } from "./part";

/** Soft studio reflections generated in code, so no HDR file is downloaded. */
function StudioEnvironment() {
  const gl = useThree((s) => s.gl);
  const env = useMemo(() => {
    const pmrem = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const texture = pmrem.fromScene(room, 0.04).texture;
    pmrem.dispose();
    room.dispose();
    return texture;
  }, [gl]);
  useEffect(() => () => env.dispose(), [env]);
  return <primitive object={env} attach="environment" />;
}

/**
 * Frames the selected part, or the whole model when nothing is selected or the
 * view is reset. Small parts are framed with some context around them.
 */
function Framing({ selected, resetToken }: { selected: string | null; resetToken: number }) {
  const bounds = useBounds();
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const root = scene.getObjectByName("component-root");
    if (!root) return;
    const whole = new Box3().setFromObject(root);
    const target = selected ? root.getObjectByName(selected) : undefined;
    if (!target) {
      bounds.refresh(whole).clip().fit();
      return;
    }
    const box = new Box3().setFromObject(target);
    const wholeSize = whole.getSize(new Vector3());
    const minSize = Math.max(wholeSize.x, wholeSize.y, wholeSize.z) * 0.55;
    const size = box.getSize(new Vector3());
    const centre = box.getCenter(new Vector3());
    const half = new Vector3(Math.max(size.x, minSize) / 2, Math.max(size.y, minSize) / 2, Math.max(size.z, minSize) / 2);
    bounds.refresh(new Box3(centre.clone().sub(half), centre.clone().add(half))).clip().fit();
  }, [bounds, scene, selected, resetToken]);
  return null;
}

export type ComponentSceneProps = {
  model: ComponentModel;
  selected: string | null;
  hovered: string | null;
  onSelect: (part: string | null) => void;
  onHover: (part: string | null) => void;
  reducedMotion: boolean;
  resetToken: number;
};

export default function ComponentScene({ model, selected, hovered, onSelect, onHover, reducedMotion, resetToken }: ComponentSceneProps) {
  const Model = models[model.kind];
  const [footprint, setFootprint] = useState(40);
  const parts = useMemo(
    () => ({ selected, hovered, select: (p: string) => onSelect(p), hover: onHover }),
    [selected, hovered, onSelect, onHover],
  );

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [40, 32, 60], fov: 28, near: 0.5, far: 4000 }}
      gl={{ antialias: true, toneMapping: ACESFilmicToneMapping, preserveDrawingBuffer: false }}
      onPointerMissed={() => onSelect(null)}
      aria-hidden="true"
    >
      <StudioEnvironment />
      <ambientLight intensity={0.25} />
      <directionalLight position={[30, 60, 40]} intensity={1.4} />
      <directionalLight position={[-40, 20, -30]} intensity={0.4} />
      <PartContext.Provider value={parts}>
        <Bounds fit clip margin={1.45} maxDuration={reducedMotion ? 0 : 0.7}>
          <Center top onCentered={({ width, depth }) => setFootprint(Math.max(width, depth))}>
            <group name="component-root">
              <Model model={model} />
            </group>
          </Center>
          <Framing selected={selected} resetToken={resetToken} />
        </Bounds>
      </PartContext.Provider>
      <ContactShadows position={[0, 0, 0]} scale={footprint * 2} far={footprint} blur={2.2} opacity={0.45} resolution={1024} />
      <OrbitControls makeDefault enableDamping={!reducedMotion} minPolarAngle={0} maxPolarAngle={Math.PI * 0.62} />
    </Canvas>
  );
}
