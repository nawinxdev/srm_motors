"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StageProps {
  accentHex: string;
}

function SpeedTunnel({ accentHex }: { accentHex: string }) {
  const count = 140;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  const streaks = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (i % 7) * 0.37;
      const radius = 3.2 + (i % 11) * 0.42;
      const z = -22 + (i % 25) * 1.1;
      const speed = 4.5 + (i % 5) * 1.4;
      const len = 0.7 + (i % 4) * 0.45;
      return { angle, radius, z, speed, len };
    });
  }, []);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const mat = mesh.material as THREE.MeshBasicMaterial;
    color.set(accentHex === "#181C24" ? "#00E5FF" : accentHex);
    mat.color.lerp(color, 0.06);

    for (let i = 0; i < count; i++) {
      const s = streaks[i];
      s.z += s.speed * Math.min(delta, 0.05);
      if (s.z > 6) s.z = -22;
      dummy.position.set(
        Math.cos(s.angle) * s.radius,
        Math.sin(s.angle) * s.radius * 0.55 + 1.1,
        s.z
      );
      dummy.scale.set(0.014, 0.014, s.len);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#00E5FF" transparent opacity={0.42} />
    </instancedMesh>
  );
}

function TelemetryRings({ accentHex }: { accentHex: string }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const targetColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (outerRef.current) outerRef.current.rotation.z += dt * 0.14;
    if (innerRef.current) innerRef.current.rotation.z -= dt * 0.24;

    targetColor.set(accentHex === "#181C24" ? "#0033FF" : accentHex);

    if (haloRef.current) {
      const mat = haloRef.current.material as THREE.MeshBasicMaterial;
      mat.color.lerp(targetColor, 0.07);
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.025;
      haloRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group position={[0, -1.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Outer HUD ring */}
      <mesh ref={outerRef}>
        <ringGeometry args={[3.35, 3.4, 96]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.35} />
      </mesh>
      {/* Inner dashed-feel segmented ring */}
      <mesh ref={innerRef} position={[0, 0, 0.01]}>
        <ringGeometry args={[2.55, 2.58, 64]} />
        <meshBasicMaterial color="#0033FF" transparent opacity={0.55} />
      </mesh>
      {/* Ambient podium glow disc */}
      <mesh ref={haloRef} position={[0, 0, -0.02]}>
        <circleGeometry args={[3.2, 64]} />
        <meshBasicMaterial color="#0033FF" transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

function CameraRig() {
  useFrame((state) => {
    const targetX = state.pointer.x * 0.45;
    const targetY = 0.35 + state.pointer.y * 0.22;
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
    state.camera.lookAt(0, -0.25, 0);
  });
  return null;
}

export default function ShowroomStage({ accentHex }: StageProps) {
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

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0.35, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#05070B", 5.5, 22]} />
        <ambientLight intensity={0.35} />
        <pointLight position={[0, 3.2, 2]} intensity={12} color="#0033FF" />
        <pointLight position={[-4, 1.5, 1]} intensity={6} color="#00E5FF" />

        {/* Subtle cyber grid floor */}
        <gridHelper
          args={[36, 36, "#1E293B", "#0F172A"]}
          position={[0, -1.58, 0]}
        />

        <TelemetryRings accentHex={accentHex} />
        <SpeedTunnel accentHex={accentHex} />
        <CameraRig />
      </Canvas>
    </div>
  );
}
