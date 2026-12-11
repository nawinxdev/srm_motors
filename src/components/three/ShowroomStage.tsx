"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface StageProps {
  accentHex: string;
  theme: "dark" | "light";
}

function BlenderStageModel() {
  const { scene } = useGLTF("/models/showroom-stage.glb");
  return <primitive object={scene} position={[0, -1.65, 0]} />;
}

function CameraRig() {
  useFrame((state) => {
    const targetX = state.pointer.x * 0.45;
    const targetY = 0.55 + state.pointer.y * 0.18;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.04
    );
    state.camera.lookAt(0, -0.3, -1.5);
  });
  return null;
}

export default function ShowroomStage({ accentHex, theme }: StageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fogColor = theme === "light" ? "#F5F7FA" : "#05070B";
  const accentLight =
    accentHex === "#181C24" || accentHex === "#E2E8F0" ? "#0033FF" : accentHex;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0.55, 7.6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={[fogColor, 7, 24]} />
        <ambientLight intensity={theme === "light" ? 1.15 : 0.45} />
        <directionalLight
          position={[0, 6, 3]}
          intensity={theme === "light" ? 1.8 : 1.1}
          color="#CFE4FF"
        />
        <pointLight position={[0, 2.2, 2.5]} intensity={14} color={accentLight} />
        <pointLight position={[-4.5, 1.8, 1]} intensity={8} color="#00E5FF" />
        <pointLight position={[4.5, 1.8, 1]} intensity={8} color="#0033FF" />

        <Suspense fallback={null}>
          <BlenderStageModel />
        </Suspense>
        <CameraRig />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/showroom-stage.glb");
