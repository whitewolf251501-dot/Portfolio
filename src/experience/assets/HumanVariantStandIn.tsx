import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';

/**
 * Refined sculptural astrolabe-core presence for Shlok (Owner Intro) and
 * AI universe personas (Yuvi, Thalos, Orion) while approved rigged human GLBs
 * are pending. Replaces awkward capsule/cylinder mannequins with intentional,
 * cohesive twilight-gold architectural presence.
 */
export function HumanVariantStandIn({
  accentColor,
  greeting = false,
  scale = 1,
}: {
  accentColor: string;
  greeting?: boolean;
  scale?: number;
}) {
  const { reducedMotion } = useWorld();
  const coreRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const speed = greeting ? 1.45 : 0.7;
    if (coreRef.current) {
      coreRef.current.position.y = 1.55 + Math.sin(t * 1.6) * 0.08;
      coreRef.current.rotation.y = t * 0.45 * speed;
    }
    if (ringARef.current) {
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.6) * 0.12;
      ringARef.current.rotation.z = t * 0.55 * speed;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = -t * 0.48 * speed;
      ringBRef.current.rotation.x = -Math.PI / 4;
    }
  });

  return (
    <group scale={scale} position={[0, 0.08, 0]}>
      {/* Sculpted dark-obsidian & gold plinth */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.48, 0.64, 0.36, 24]} />
        <meshStandardMaterial color="#182038" metalness={0.62} roughness={0.34} />
      </mesh>
      <mesh position={[0, 0.37, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.49, 0.028, 10, 32]} />
        <meshStandardMaterial color="#f0c674" emissive="#f0c674" emissiveIntensity={0.65} metalness={0.86} roughness={0.22} />
      </mesh>
      {/* Subtle upward light veil */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.18, 0.44, 1.9, 18, 1, true]} />
        <meshBasicMaterial color={accentColor} transparent opacity={greeting ? 0.2 : 0.11} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Suspended sculptural diamond core + brass orbital rings */}
      <group ref={coreRef} position={[0, 1.55, 0]}>
        <mesh scale={[0.72, 1.15, 0.72]}>
          <octahedronGeometry args={[0.44, 0]} />
          <meshStandardMaterial
            color="#f8fafc"
            emissive={accentColor}
            emissiveIntensity={greeting ? 1.35 : 0.95}
            toneMapped={false}
            metalness={0.85}
            roughness={0.14}
          />
        </mesh>
        <mesh ref={ringARef}>
          <torusGeometry args={[0.68, 0.022, 10, 40]} />
          <meshStandardMaterial color="#f0c674" emissive="#d9a959" emissiveIntensity={0.65} metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh ref={ringBRef}>
          <torusGeometry args={[0.88, 0.016, 10, 40]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.05} toneMapped={false} metalness={0.75} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}
