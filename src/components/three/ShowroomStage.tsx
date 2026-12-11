"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface StageProps {
  theme: "dark" | "light";
  modelUrl?: string | null;
  exploded?: boolean;
  resetSignal?: number;
}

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

/**
 * Loads ANY realistic multi-mesh sportbike `.glb` (Sketchfab / Tripo3D / Meshy),
 * auto-scales and grounds it onto the podium, and smoothly explodes every sub-mesh
 * radially outward from the bike's center when `exploded` is true.
 */
function FullBike3D({
  modelUrl,
  exploded,
}: {
  modelUrl: string;
  exploded: boolean;
}) {
  const { scene } = useGLTF(modelUrl);
  const cloned = useMemo(() => scene.clone(true), [scene]);

  const meshData = useRef<
    Array<{
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      explodeOffset: THREE.Vector3;
    }>
  >([]);

  const { scale, offset } = useMemo(() => {
    cloned.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetSpan = 3.2;
    const s = targetSpan / maxDim;

    // Ground the tires flush on top of the podium deck (y = -1.42)
    return {
      scale: s,
      offset: new THREE.Vector3(
        -center.x * s,
        -box.min.y * s - 1.42,
        -center.z * s
      ),
    };
  }, [cloned]);

  useEffect(() => {
    cloned.updateMatrixWorld(true);
    const rootBox = new THREE.Box3().setFromObject(cloned);
    const rootCenter = new THREE.Vector3();
    const rootSize = new THREE.Vector3();
    rootBox.getCenter(rootCenter);
    rootBox.getSize(rootSize);
    const maxDim = Math.max(rootSize.x, rootSize.y, rootSize.z) || 1;

    const entries: Array<{
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      explodeOffset: THREE.Vector3;
    }> = [];

    let idx = 0;
    cloned.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const mBox = new THREE.Box3().setFromObject(child);
      const mCenter = new THREE.Vector3();
      mBox.getCenter(mCenter);

      const dir = mCenter.sub(rootCenter);
      if (dir.lengthSq() < 1e-4) {
        // Fallback radial spread for centered parts
        const ang = (idx * 2.39996) % (Math.PI * 2);
        dir.set(Math.cos(ang), 0.35, Math.sin(ang));
      } else {
        dir.normalize();
      }
      // Subtle upward lift so lower parts don't clip through the podium floor
      dir.y = Math.max(dir.y, -0.05) + 0.12;
      dir.normalize();

      const distance = maxDim * 0.28;
      entries.push({
        mesh: child,
        basePos: child.position.clone(),
        explodeOffset: dir.multiplyScalar(distance),
      });
      idx++;
    });

    meshData.current = entries;
  }, [cloned]);

  useFrame(() => {
    for (const item of meshData.current) {
      const targetX = item.basePos.x + (exploded ? item.explodeOffset.x : 0);
      const targetY = item.basePos.y + (exploded ? item.explodeOffset.y : 0);
      const targetZ = item.basePos.z + (exploded ? item.explodeOffset.z : 0);

      item.mesh.position.x = THREE.MathUtils.lerp(
        item.mesh.position.x,
        targetX,
        0.045
      );
      item.mesh.position.y = THREE.MathUtils.lerp(
        item.mesh.position.y,
        targetY,
        0.045
      );
      item.mesh.position.z = THREE.MathUtils.lerp(
        item.mesh.position.z,
        targetZ,
        0.045
      );
    }
  });

  return (
    <group position={offset} scale={scale}>
      <primitive object={cloned} />
    </group>
  );
}

function StaticCameraRig() {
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

export default function ShowroomStage({
  theme,
  modelUrl = null,
  exploded = false,
  resetSignal = 0,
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
  const has3DBike = Boolean(modelUrl);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 z-0 ${
        has3DBike ? "pointer-events-auto cursor-grab active:cursor-grabbing" : "pointer-events-none"
      }`}
    >
      <Canvas
        key={resetSignal}
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        camera={{
          position: has3DBike ? [3.4, 0.9, 4.4] : [0, 0.55, 7.6],
          fov: 42,
        }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={[fogColor, 8, 26]} />
        <ambientLight intensity={theme === "light" ? 1.5 : 0.75} />
        <directionalLight
          position={[4, 7, 4]}
          intensity={theme === "light" ? 2.2 : 1.8}
          color="#FFFFFF"
        />
        <pointLight position={[-4.5, 2.4, 2]} intensity={10} color="#F4F4F5" />
        <pointLight position={[4.5, 2.4, -2]} intensity={8} color="#D4D4D8" />

        <Suspense fallback={null}>
          <EditorialBlenderPodium theme={theme} />
          {modelUrl && <FullBike3D modelUrl={modelUrl} exploded={exploded} />}
        </Suspense>

        {has3DBike ? (
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            enablePan={false}
            minDistance={3.2}
            maxDistance={9.5}
            minPolarAngle={0.2}
            maxPolarAngle={Math.PI / 2 - 0.05}
            target={[0, -0.5, 0]}
            autoRotate={!exploded}
            autoRotateSpeed={1.2}
          />
        ) : (
          <StaticCameraRig />
        )}
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/showroom-stage.glb");
