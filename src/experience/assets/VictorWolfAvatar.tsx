import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as THREE from 'three';

// RULE: VICTOR IS THE ONLY WOLF in MY WORLD.
// The external GLB (/assets/characters/victor-wolf.glb, 13.26 MB) is gated behind
// VITE_ENABLE_VICTOR_GLB=true until its redistribution licence (Decision D-015) is verified.
// In public production builds where the GLB is excluded, a dignified zero-404 Velmora
// Wolf Commander stand-in renders seamlessly with no failed network requests.
const ENABLE_VICTOR_GLB =
  (import.meta as ImportMeta & { env?: Record<string, string> }).env?.VITE_ENABLE_VICTOR_GLB === 'true';

class WolfErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function VictorCommanderStandIn({ greeting, scale = 1.05 }: { greeting: boolean; scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = 0.12 + Math.sin(t * 1.4) * 0.025;
    }
    if (armRef.current) {
      const targetRaise = greeting ? 2.15 : 0.16;
      const sway = greeting ? Math.sin(t * 2.6) * 0.14 : 0;
      armRef.current.rotation.z = THREE.MathUtils.lerp(armRef.current.rotation.z, targetRaise + sway, 0.08);
    }
  });

  return (
    <group ref={groupRef} scale={scale} position={[0, 0.12, 0]}>
      {/* Boots / stance */}
      <mesh position={[-0.13, 0.42, 0]}>
        <capsuleGeometry args={[0.09, 0.64, 6, 12]} />
        <meshStandardMaterial color="#181c28" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0.13, 0.42, 0]}>
        <capsuleGeometry args={[0.09, 0.64, 6, 12]} />
        <meshStandardMaterial color="#181c28" roughness={0.55} metalness={0.35} />
      </mesh>
      {/* Velmora Commander armored coat */}
      <mesh position={[0, 1.12, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.74, 16]} />
        <meshStandardMaterial color="#1e2436" roughness={0.42} metalness={0.55} emissive="#f0c674" emissiveIntensity={0.08} />
      </mesh>
      {/* Shoulder pauldrons */}
      <mesh position={[-0.27, 1.42, 0]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#2a3148" roughness={0.38} metalness={0.6} />
      </mesh>
      <mesh position={[0.27, 1.42, 0]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#2a3148" roughness={0.38} metalness={0.6} />
      </mesh>
      {/* Gold Velmora collar */}
      <mesh position={[0, 1.49, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.17, 0.025, 8, 24]} />
        <meshStandardMaterial color="#f0c674" emissive="#f0c674" emissiveIntensity={0.55} metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.57, 0]}>
        <cylinderGeometry args={[0.075, 0.09, 0.18, 12]} />
        <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.3} />
      </mesh>
      {/* Left arm */}
      <group position={[-0.27, 1.42, 0]} rotation={[0, 0, -0.14]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.068, 0.46, 6, 10]} />
          <meshStandardMaterial color="#1e2436" roughness={0.46} metalness={0.45} />
        </mesh>
      </group>
      {/* Right arm (calm greeting wave) */}
      <group ref={armRef} position={[0.27, 1.42, 0]} rotation={[0, 0, 0.16]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.068, 0.46, 6, 10]} />
          <meshStandardMaterial color="#1e2436" roughness={0.46} metalness={0.45} />
        </mesh>
        <mesh position={[0, -0.56, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.4} metalness={0.3} />
        </mesh>
      </group>
      {/* Stylized Wolf Commander head silhouette (pointed ears + amber visor hint) */}
      <mesh position={[0, 1.77, 0]}>
        <sphereGeometry args={[0.19, 20, 20]} />
        <meshStandardMaterial color="#334155" roughness={0.42} metalness={0.35} emissive="#f0c674" emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[-0.12, 1.97, -0.02]} rotation={[0, 0, 0.24]}>
        <coneGeometry args={[0.075, 0.2, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh position={[0.12, 1.97, -0.02]} rotation={[0, 0, -0.24]}>
        <coneGeometry args={[0.075, 0.2, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh position={[0, 1.78, 0.16]}>
        <boxGeometry args={[0.2, 0.045, 0.04]} />
        <meshStandardMaterial color="#f59e0b" emissive="#fbbf24" emissiveIntensity={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

function WolfInner({ greeting, scale = 1.05 }: { greeting: boolean; scale?: number }) {
  const { scene, animations } = useGLTF('/assets/characters/victor-wolf.glb');
  const cloned = useMemo(() => cloneSkinned(scene), [scene]);
  const { actions } = useAnimations(animations, cloned);

  useEffect(() => {
    const clip = greeting
      ? actions['Greeting'] || actions['Help_One_Arm'] || actions['Idle_Subtle']
      : actions['Idle_Subtle'] || actions['Idle_A'];
    if (!clip) return;
    clip.reset().fadeIn(0.45).play();
    return () => {
      clip.fadeOut(0.35);
    };
  }, [actions, greeting]);

  return <primitive object={cloned} scale={scale} position={[0, 0.2, 0]} />;
}

export function VictorWolfAvatar({
  greeting = false,
  scale = 1.05,
}: {
  greeting?: boolean;
  scale?: number;
}) {
  const fallback = <VictorCommanderStandIn greeting={greeting} scale={scale} />;

  if (!ENABLE_VICTOR_GLB) {
    return fallback;
  }

  return (
    <WolfErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <WolfInner greeting={greeting} scale={scale} />
      </Suspense>
    </WolfErrorBoundary>
  );
}
