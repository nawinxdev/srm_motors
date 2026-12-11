"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface StageProps {
  theme: "dark" | "light";
  accentColor?: string;
}

function EditorialBlenderPodium({
  theme,
  accentColor,
}: {
  theme: "dark" | "light";
  accentColor: string;
}) {
  const { scene } = useGLTF("/models/showroom-stage.glb");
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    const isLight = theme === "light";
    const glowHex = accentColor || (isLight ? "#0033FF" : "#60A5FA");

    cloned.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const mat = (child.material as THREE.MeshStandardMaterial)?.clone();
      if (!mat) return;

      const name = (child.name || "").toLowerCase();
      if (name.includes("neon") || name.includes("led")) {
        mat.color.set(glowHex);
        mat.emissive.set(glowHex);
        mat.emissiveIntensity = isLight ? 1.15 : 2.2;
        mat.roughness = 0.2;
      } else if (name.includes("podium")) {
        mat.color.set(isLight ? "#E2E8F0" : "#181A1F");
        mat.metalness = isLight ? 0.35 : 0.84;
        mat.roughness = isLight ? 0.35 : 0.22;
      } else if (name.includes("arch")) {
        mat.color.set(isLight ? "#CBD5E1" : "#1F2228");
        mat.metalness = isLight ? 0.45 : 0.88;
        mat.roughness = 0.3;
      } else {
        mat.color.set(isLight ? "#EEF2F6" : "#111214");
        mat.metalness = isLight ? 0.15 : 0.55;
        mat.roughness = isLight ? 0.5 : 0.28;
      }

      child.material = mat;
    });
  }, [cloned, theme, accentColor]);

  return <primitive object={cloned} position={[0, -1.65, 0]} />;
}

/**
 * Responsive 3D camera rig: adapts Z distance & FOV across portrait mobile,
 * tablet, and desktop viewports while smoothly tracking pointer parallax.
 */
function ResponsiveCameraRig() {
  const { size, camera } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const persp = camera as THREE.PerspectiveCamera;
    if (aspect < 0.75) {
      // Portrait mobile
      persp.fov = 52;
      persp.position.z = 9.4;
    } else if (aspect < 1.2) {
      // Tablet / square
      persp.fov = 46;
      persp.position.z = 8.4;
    } else {
      // Desktop & ultrawide
      persp.fov = 42;
      persp.position.z = 7.6;
    }
    persp.updateProjectionMatrix();
  }, [size.width, size.height, camera]);

  useFrame((state) => {
    const isNarrow = state.size.width < 640;
    const targetX = state.pointer.x * (isNarrow ? 0.18 : 0.42);
    const targetY = (isNarrow ? 0.45 : 0.55) + state.pointer.y * (isNarrow ? 0.08 : 0.16);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.045
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.045
    );
    state.camera.lookAt(0, -0.35, -1.5);
  });

  return null;
}

export default function ShowroomStage({
  theme,
  accentColor = "#2563EB",
}: StageProps) {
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
        <fog attach="fog" args={[fogColor, 7, 25]} />
        <ambientLight intensity={theme === "light" ? 1.35 : 0.55} />
        <directionalLight
          position={[0, 6, 3]}
          intensity={theme === "light" ? 1.9 : 1.45}
          color="#FFFFFF"
        />
        <pointLight
          position={[-4.5, 2.2, 1.5]}
          intensity={theme === "light" ? 5 : 9}
          color={accentColor}
        />
        <pointLight
          position={[4.5, 2.2, 1.5]}
          intensity={theme === "light" ? 5 : 8}
          color="#D4D4D8"
        />

        <Suspense fallback={null}>
          <EditorialBlenderPodium theme={theme} accentColor={accentColor} />
        </Suspense>
        <ResponsiveCameraRig />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/showroom-stage.glb");
