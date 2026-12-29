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
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const speed = greeting ? 1.45 : 0.65;
    if (coreRef.current) {
      coreRef.current.position.y = 1.6 + Math.sin(t * 1.5) * 0.07;
      coreRef.current.rotation.y = t * 0.42 * speed;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.52 * speed;
      ringRef.current.rotation.x = Math.PI / 3;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.4 * speed;
      outerRef.current.rotation.x = -Math.PI / 4;
    }
  });

  return (
    <group scale={scale} position={[0, 0.08, 0]}>
      {/* Commander obsidian & gold plinth */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.52, 0.7, 0.4, 24]} />
        <meshStandardMaterial color="#181f36" metalness={0.68} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.41, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.53, 0.032, 10, 32]} />
        <meshStandardMaterial color="#f0c674" emissive="#f0c674" emissiveIntensity={1.05} toneMapped={false} metalness={0.88} roughness={0.2} />
      </mesh>
      {/* Subtle amber command beacon veil */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.2, 0.48, 2.0, 18, 1, true]} />
        <meshBasicMaterial color="#f0c674" transparent opacity={greeting ? 0.22 : 0.12} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Sculpted golden-amber Velmora astrolabe sigil (replaces primitive mannequin pending D-015 GLB) */}
      <group ref={coreRef} position={[0, 1.6, 0]}>
        <mesh scale={[0.78, 1.25, 0.78]}>
          <octahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial
            color="#fff6df"
            emissive="#f59e0b"
            emissiveIntensity={greeting ? 1.4 : 1.05}
            toneMapped={false}
            metalness={0.88}
            roughness={0.14}
          />
        </mesh>
        <mesh ref={ringRef}>
          <torusGeometry args={[0.74, 0.026, 10, 44]} />
          <meshStandardMaterial color="#f0c674" emissive="#d9a959" emissiveIntensity={0.85} metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh ref={outerRef}>
          <torusGeometry args={[0.96, 0.018, 10, 44]} />
          <meshStandardMaterial color="#7dd3fc" emissive="#6bc4ff" emissiveIntensity={0.95} metalness={0.78} roughness={0.22} />
        </mesh>
      </group>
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
