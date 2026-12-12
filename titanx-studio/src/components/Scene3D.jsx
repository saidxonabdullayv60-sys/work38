import { Suspense, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";

function EnergyCore({ rotationY }) {
  const coreRef = useRef(null);

  useFrame((state, delta) => {
    if (!coreRef.current) return;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;
    const scrollRotation = rotationY?.get?.() ?? 0;

    coreRef.current.rotation.x = THREE.MathUtils.damp(
      coreRef.current.rotation.x,
      -pointerY * 0.3,
      4,
      delta,
    );
    coreRef.current.rotation.y = THREE.MathUtils.damp(
      coreRef.current.rotation.y,
      pointerX * 0.45 + scrollRotation,
      4,
      delta,
    );
    coreRef.current.rotation.z = THREE.MathUtils.damp(
      coreRef.current.rotation.z,
      Math.sin(state.clock.elapsedTime * 0.25) * 0.08,
      3,
      delta,
    );
  });

  return (
    <group ref={coreRef}>
      <mesh>
        <torusKnotGeometry args={[0.92, 0.25, 180, 36, 2, 3]} />
        <meshPhysicalMaterial
          color="#bdf9ff"
          metalness={0.85}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive="#003b49"
          emissiveIntensity={0.65}
        />
      </mesh>
      <mesh rotation={[0.5, 0.2, 0]}>
        <icosahedronGeometry args={[0.38, 2]} />
        <meshPhysicalMaterial
          color="#00f0ff"
          metalness={0.5}
          roughness={0.16}
          transmission={0.15}
          thickness={1.5}
          emissive="#00aabb"
          emissiveIntensity={1.5}
        />
      </mesh>
      <mesh rotation={[1.1, 0.3, 0.5]}>
        <torusGeometry args={[1.52, 0.012, 12, 180]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>
      <mesh rotation={[0.3, 1.1, 0.8]}>
        <torusGeometry args={[1.72, 0.008, 12, 180]} />
        <meshBasicMaterial color="#ff2a54" />
      </mesh>
      <mesh rotation={[0.7, 0.9, 0.2]}>
        <torusGeometry args={[0.62, 0.009, 10, 120]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function FloatingCore({ rotationY }) {
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.55}>
      <EnergyCore rotationY={rotationY} />
    </Float>
  );
}

export default function Scene3D({ rotationY }) {
  return (
    <Canvas
      className="hero-canvas"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <pointLight
        position={[3, 2, 2]}
        color="#00f0ff"
        intensity={35}
        distance={8}
      />
      <pointLight
        position={[-3, -2, 2]}
        color="#ff2a54"
        intensity={20}
        distance={7}
      />
      <Suspense fallback={null}>
        <FloatingCore rotationY={rotationY} />
        <Sparkles
          count={85}
          scale={4.5}
          size={2.5}
          speed={0.4}
          opacity={0.75}
          color="#9bf7ff"
        />
      </Suspense>
    </Canvas>
  );
}
