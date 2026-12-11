"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function ParticleField({ count = 220 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const purple = new THREE.Color("#a855f7");
    const cyan = new THREE.Color("#22d3ee");
    const blue = new THREE.Color("#3b82f6");

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration/stability
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      const radius = 3.1 + r1 * 5.2;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = radius * Math.cos(phi) - 1.2;

      const palette = i % 3 === 0 ? cyan : i % 3 === 1 ? purple : blue;
      col[i * 3] = palette.r;
      col[i * 3 + 1] = palette.g;
      col[i * 3 + 2] = palette.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.04;
    pointsRef.current.rotation.x += delta * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.048}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CoreAssembly() {
  const rigRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const ringThreeRef = useRef<THREE.Mesh>(null);
  const orbitersRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  // Responsive scale and horizontal offset so text remains unobstructed on desktop
  const isCompact = viewport.width < 7.2;
  const baseScale = isCompact ? 0.72 : 1;
  const baseX = isCompact ? 0 : 1.75;
  const baseY = isCompact ? -0.35 : 0.05;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scrollProgress =
      typeof window !== "undefined" ? Math.min(window.scrollY / 800, 1.5) : 0;

    if (rigRef.current) {
      const targetRotY = state.pointer.x * 0.42 + scrollProgress * 0.65;
      const targetRotX = -state.pointer.y * 0.28 + scrollProgress * 0.25;
      const targetPosX = baseX + state.pointer.x * 0.24;
      const targetPosY = baseY + state.pointer.y * 0.16 - scrollProgress * 0.55;

      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        0.05
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        0.05
      );
      rigRef.current.position.x = THREE.MathUtils.lerp(
        rigRef.current.position.x,
        targetPosX,
        0.05
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        targetPosY,
        0.05
      );
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y += delta * 0.35;
      innerCoreRef.current.rotation.z += delta * 0.2;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.28;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.22;
      ringTwoRef.current.rotation.y = Math.sin(t * 0.4) * 0.18;
    }
    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.x += delta * 0.16;
    }
    if (orbitersRef.current) {
      orbitersRef.current.rotation.y += delta * 0.24;
      orbitersRef.current.rotation.z = Math.sin(t * 0.35) * 0.12;
    }
  });

  return (
    <group ref={rigRef} position={[baseX, baseY, 0]} scale={baseScale}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
        {/* Floating Glass Outer Sphere */}
        <mesh>
          <sphereGeometry args={[1.38, 64, 64]} />
          <meshPhysicalMaterial
            color="#d8b4fe"
            transmission={0.78}
            opacity={1}
            transparent
            roughness={0.07}
            metalness={0.08}
            ior={1.48}
            thickness={1.5}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.9}
            iridescenceIOR={1.35}
          />
        </mesh>

        {/* Inner Wireframe / Faceted Energy Core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#7c3aed"
            emissiveIntensity={1.6}
            metalness={0.85}
            roughness={0.2}
            wireframe
          />
        </mesh>

        {/* Glowing Nucleus */}
        <mesh>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={2.2}
            roughness={0.15}
          />
        </mesh>

        {/* Futuristic Digital Orbital Rings */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 2.4, 0.35, 0]}>
          <torusGeometry args={[2.05, 0.022, 24, 140]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={1.4}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.1, -0.45, 0.2]}>
          <torusGeometry args={[2.38, 0.018, 24, 140]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#8b5cf6"
            emissiveIntensity={1.5}
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>

        <mesh ref={ringThreeRef} rotation={[0.45, 0.9, 0]}>
          <torusGeometry args={[2.7, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#3b82f6"
            emissiveIntensity={0.9}
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>

        {/* Abstract Metallic & Geometric Orbiters */}
        <group ref={orbitersRef}>
          <mesh position={[2.25, 0.72, 0.45]} rotation={[0.5, 0.4, 0]}>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial
              color="#c4b5fd"
              metalness={0.95}
              roughness={0.12}
              emissive="#6d28d9"
              emissiveIntensity={0.6}
            />
          </mesh>

          <mesh position={[-2.15, -0.68, 0.7]} rotation={[0.2, 0.8, 0.4]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial
              color="#67e8f9"
              metalness={0.95}
              roughness={0.12}
              emissive="#0891b2"
              emissiveIntensity={0.75}
            />
          </mesh>

          <mesh position={[0.45, 1.95, -0.65]} rotation={[0.8, 0.2, 0.5]}>
            <boxGeometry args={[0.24, 0.24, 0.24]} />
            <meshStandardMaterial
              color="#93c5fd"
              metalness={0.92}
              roughness={0.15}
              emissive="#2563eb"
              emissiveIntensity={0.65}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export default function HeroScene3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 44 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <fog attach="fog" args={["#040407", 7.5, 17]} />
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 4, 5]} intensity={32} color="#a855f7" />
      <pointLight position={[-5, -3, 4]} intensity={26} color="#22d3ee" />
      <spotLight
        position={[0, 6, 4]}
        angle={0.45}
        penumbra={0.8}
        intensity={25}
        color="#60a5fa"
      />

      {/* Procedural environment reflections without external CDN fetches */}
      <Environment resolution={128}>
        <Lightformer
          form="ring"
          intensity={2.4}
          color="#a855f7"
          position={[4, 3, 2]}
          scale={5}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color="#22d3ee"
          position={[-4, -2, 3]}
          scale={[6, 2, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.6}
          color="#ffffff"
          position={[0, 5, -2]}
          scale={4}
        />
      </Environment>

      <ParticleField count={210} />
      <CoreAssembly />
    </Canvas>
  );
}
