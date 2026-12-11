"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface StageProps {
  theme: "dark" | "light";
}

/**
 * Loads the Blender-sculpted showroom-stage.glb and restyles its materials
 * into the editorial monochrome studio palette matching the Hero section.
 */
function EditorialBlenderPodium({ theme }: { theme: "dark" | "light" }) {
  const { scene } = useGLTF("/models/showroom-stage.glb");
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    const isLight = theme === "light";
    cloned.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const mat = (child.material as THREE.MeshStandardMaterial)?.clone();
      if (!mat) return;

      const name = (child.name || "").toLowerCase();
      if (name.includes("neon") || name.includes("led")) {
        // Subtle editorial silver/white studio rim light instead of loud neon blue/cyan
        mat.color.set(isLight ? "#475569" : "#E4E4E7");
        mat.emissive.set(isLight ? "#64748B" : "#D4D4D8");
        mat.emissiveIntensity = isLight ? 0.85 : 1.45;
        mat.roughness = 0.25;
      } else if (name.includes("podium")) {
        mat.color.set(isLight ? "#E2E8F0" : "#181A1F");
        mat.metalness = isLight ? 0.35 : 0.82;
        mat.roughness = isLight ? 0.35 : 0.24;
      } else if (name.includes("arch")) {
        mat.color.set(isLight ? "#CBD5E1" : "#1F2228");
        mat.metalness = isLight ? 0.45 : 0.88;
        mat.roughness = 0.32;
      } else {
        // Floor
        mat.color.set(isLight ? "#EEF2F6" : "#111214");
        mat.metalness = isLight ? 0.15 : 0.55;
        mat.roughness = isLight ? 0.5 : 0.28;
      }

      child.material = mat;
    });
  }, [cloned, theme]);

  return <primitive object={cloned} position={[0, -1.65, 0]} />;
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

export default function ShowroomStage({ theme }: StageProps) {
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

  const fogColor = theme === "light" ? "#F5F7FA" : "#111214";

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
        <ambientLight intensity={theme === "light" ? 1.35 : 0.55} />
        <directionalLight
          position={[0, 6, 3]}
          intensity={theme === "light" ? 1.9 : 1.4}
          color="#FFFFFF"
        />
        <pointLight position={[-4.5, 2.2, 1.5]} intensity={8} color="#E4E4E7" />
        <pointLight position={[4.5, 2.2, 1.5]} intensity={8} color="#D4D4D8" />

        <Suspense fallback={null}>
          <EditorialBlenderPodium theme={theme} />
        </Suspense>
        <CameraRig />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/showroom-stage.glb");
