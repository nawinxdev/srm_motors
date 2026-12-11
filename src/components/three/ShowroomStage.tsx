"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface StageProps {
  theme: "dark" | "light";
  mode?: "photo" | "3d";
  orbitDeg?: number;
  colorHex?: string;
  exploded?: boolean;
  autoSpin?: boolean;
  onBikeClick?: () => void;
}

const EXPLODE_VECTORS: Record<
  string,
  { offset: [number, number, number]; label?: string }
> = {
  Part_Headlamp: { offset: [0.95, 0.25, 0.0], label: "Bi-LED Headlamp" },
  Part_Cockpit: { offset: [0.25, 0.9, 0.0], label: "Y-Connect TFT Cockpit" },
  Part_FuelTank: { offset: [0.0, 0.85, 0.0], label: "Sculpted Fuel Tank" },
  Part_Fairings: { offset: [0.35, 0.15, 0.72], label: "Aero Fairings" },
  Part_USDForks: { offset: [0.65, -0.05, -0.55], label: "Gold USD Forks" },
  Part_Engine: { offset: [0.0, -0.1, 0.0], label: "249cc DOHC Engine" },
  Part_Exhaust: { offset: [-0.45, -0.18, -0.68], label: "Racing Exhaust" },
  Part_FrontWheel: { offset: [1.05, -0.25, 0.0], label: "Front Wheel" },
  Part_ABSBrake: { offset: [1.1, -0.15, 0.55], label: "Dual-Channel ABS" },
  Part_RearWheel: { offset: [-0.95, -0.22, 0.0], label: "Rear Wheel" },
  Part_TailCowl: { offset: [-0.85, 0.55, 0.0], label: "Tail Cowl" },
  Part_Taillight: { offset: [-1.15, 0.6, 0.0] },
};

const PAINTABLE_PARTS = new Set([
  "Part_Fairings",
  "Part_FuelTank",
  "Part_TailCowl",
]);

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
        mat.color.set(isLight ? "#EEF2F6" : "#111214");
        mat.metalness = isLight ? 0.15 : 0.55;
        mat.roughness = isLight ? 0.5 : 0.28;
      }

      child.material = mat;
    });
  }, [cloned, theme]);

  return <primitive object={cloned} position={[0, -1.65, 0]} />;
}

function ExplodableBike3D({
  colorHex,
  exploded,
  theme,
  onBikeClick,
}: {
  colorHex: string;
  exploded: boolean;
  theme: "dark" | "light";
  onBikeClick?: () => void;
}) {
  const { scene } = useGLTF("/models/yamaha-r2-parts.glb");
  const cloned = useMemo(() => scene.clone(true), [scene]);
  const basePositions = useRef<Map<string, THREE.Vector3>>(new Map());
  const [labelAnchors, setLabelAnchors] = useState<
    Array<{ name: string; label: string; pos: [number, number, number] }>
  >([]);

  // Capture base positions once & compute label anchors
  useEffect(() => {
    const anchors: Array<{
      name: string;
      label: string;
      pos: [number, number, number];
    }> = [];

    cloned.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      if (!basePositions.current.has(child.name)) {
        basePositions.current.set(child.name, child.position.clone());
      }
      const cfg = EXPLODE_VECTORS[child.name];
      if (cfg?.label) {
        child.geometry.computeBoundingBox();
        const center = new THREE.Vector3();
        child.geometry.boundingBox?.getCenter(center);
        anchors.push({
          name: child.name,
          label: cfg.label,
          pos: [
            center.x + cfg.offset[0],
            center.y + cfg.offset[1] + 0.22,
            center.z + cfg.offset[2],
          ],
        });
      }
    });
    setLabelAnchors(anchors);
  }, [cloned]);

  // Apply live paint color swatch to fairings, fuel tank & tail cowl
  useEffect(() => {
    cloned.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      if (!PAINTABLE_PARTS.has(child.name)) return;
      const mat = (child.material as THREE.MeshStandardMaterial)?.clone();
      if (!mat) return;
      mat.color.set(colorHex);
      mat.metalness = colorHex === "#E2E8F0" ? 0.25 : 0.6;
      mat.roughness = 0.18;
      child.material = mat;
    });
  }, [cloned, colorHex]);

  // Smooth slow-motion explode / reassemble animation every frame
  useFrame(() => {
    cloned.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const base = basePositions.current.get(child.name);
      const cfg = EXPLODE_VECTORS[child.name];
      if (!base || !cfg) return;
      const targetX = base.x + (exploded ? cfg.offset[0] : 0);
      const targetY = base.y + (exploded ? cfg.offset[1] : 0);
      const targetZ = base.z + (exploded ? cfg.offset[2] : 0);
      child.position.x = THREE.MathUtils.lerp(child.position.x, targetX, 0.045);
      child.position.y = THREE.MathUtils.lerp(child.position.y, targetY, 0.045);
      child.position.z = THREE.MathUtils.lerp(child.position.z, targetZ, 0.045);
    });
  });

  return (
    <group
      position={[0, -1.38, 0]}
      scale={1.55}
      onClick={(e) => {
        e.stopPropagation();
        onBikeClick?.();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <primitive object={cloned} />

      {/* Floating Editorial Part Callout Tags when Exploded */}
      {exploded &&
        labelAnchors.map((item) => (
          <Html
            key={item.name}
            position={item.pos}
            center
            distanceFactor={8}
            style={{ pointerEvents: "none" }}
          >
            <div
              className={`whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase shadow-lg backdrop-blur-md ${
                theme === "dark"
                  ? "border-white/25 bg-[#111214]/85 text-white"
                  : "border-slate-900/20 bg-white/90 text-[#111214]"
              }`}
            >
              {item.label}
            </div>
          </Html>
        ))}
    </group>
  );
}

function PhotoCameraRig({ orbitDeg }: { orbitDeg: number }) {
  useFrame((state) => {
    const rad = (orbitDeg * Math.PI) / 180;
    const radius = 7.4;
    const targetX = Math.sin(rad) * radius + state.pointer.x * 0.35;
    const targetZ = Math.cos(rad) * radius;
    const targetY = 0.55 + state.pointer.y * 0.16;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.06
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      0.06
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.06
    );
    state.camera.lookAt(0, -0.35, 0);
  });
  return null;
}

export default function ShowroomStage({
  theme,
  mode = "photo",
  orbitDeg = 0,
  colorHex = "#181C24",
  exploded = false,
  autoSpin = true,
  onBikeClick,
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
      className={`absolute inset-0 z-0 ${
        mode === "3d" ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        camera={{
          position: mode === "3d" ? [3.6, 1.1, 4.8] : [0, 0.55, 7.4],
          fov: 42,
        }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={[fogColor, 8, 26]} />
        <ambientLight intensity={theme === "light" ? 1.45 : 0.65} />
        <directionalLight
          position={[4, 7, 4]}
          intensity={theme === "light" ? 2.1 : 1.7}
          color="#FFFFFF"
        />
        <pointLight position={[-4.5, 2.4, 2]} intensity={10} color="#F4F4F5" />
        <pointLight position={[4.5, 2.4, -2]} intensity={8} color="#D4D4D8" />

        <Suspense fallback={null}>
          <EditorialBlenderPodium theme={theme} />
          {mode === "3d" && (
            <ExplodableBike3D
              colorHex={colorHex}
              exploded={exploded}
              theme={theme}
              onBikeClick={onBikeClick}
            />
          )}
        </Suspense>

        {mode === "3d" ? (
          <OrbitControls
            enableDamping
            dampingFactor={0.055}
            enablePan={false}
            minDistance={3.6}
            maxDistance={10.5}
            minPolarAngle={0.25}
            maxPolarAngle={Math.PI / 2 - 0.06}
            target={[0, -0.5, 0]}
            autoRotate={autoSpin && !exploded}
            autoRotateSpeed={1.35}
          />
        ) : (
          <PhotoCameraRig orbitDeg={orbitDeg} />
        )}
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/showroom-stage.glb");
useGLTF.preload("/models/yamaha-r2-parts.glb");
