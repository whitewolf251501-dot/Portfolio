import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Stylized dignified human-silhouette stand-in for Shlok (owner intro) and
 * human Shlok variants (Yuvi, Thalos, Orion).
 * Replaces random robot placeholders — NO fabricated real-person likeness is invented.
 * Ready for drop-in swap once Shlok supplies approved human GLB character references.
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
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Subtle natural breathing idle
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.025;
    }
    // Gentle, restrained greeting wave (anatomically calm — NO exaggerated swings or punching)
    // In Three.js, rotating a -Y limb around +Z by positive angle lifts it outward & upward (+X, +Y).
    if (armRef.current) {
      const targetRaise = greeting ? 2.25 : 0.16;
      const gentleWave = greeting ? Math.sin(t * 2.8) * 0.16 : 0;
      armRef.current.rotation.z = THREE.MathUtils.lerp(
        armRef.current.rotation.z,
        targetRaise + gentleWave,
        0.08
      );
    }
  });

  return (
    <group ref={groupRef} scale={scale} position={[0, 0.12, 0]}>
      {/* Legs / tailored stance */}
      <mesh position={[-0.115, 0.42, 0]}>
        <capsuleGeometry args={[0.082, 0.64, 6, 12]} />
        <meshStandardMaterial color="#1b2338" roughness={0.62} metalness={0.25} />
      </mesh>
      <mesh position={[0.115, 0.42, 0]}>
        <capsuleGeometry args={[0.082, 0.64, 6, 12]} />
        <meshStandardMaterial color="#1b2338" roughness={0.62} metalness={0.25} />
      </mesh>

      {/* Torso / long coat silhouette */}
      <mesh position={[0, 1.12, 0]}>
        <cylinderGeometry args={[0.22, 0.27, 0.72, 16]} />
        <meshStandardMaterial
          color="#232e4a"
          roughness={0.48}
          metalness={0.35}
          emissive={accentColor}
          emissiveIntensity={0.08}
        />
      </mesh>
      {/* Shoulder caps connecting arms seamlessly to torso */}
      <mesh position={[-0.24, 1.42, 0]}>
        <sphereGeometry args={[0.088, 12, 12]} />
        <meshStandardMaterial color="#232e4a" roughness={0.48} metalness={0.35} />
      </mesh>
      <mesh position={[0.24, 1.42, 0]}>
        <sphereGeometry args={[0.088, 12, 12]} />
        <meshStandardMaterial color="#232e4a" roughness={0.48} metalness={0.35} />
      </mesh>
      {/* Subtle accent collar trim */}
      <mesh position={[0, 1.48, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.155, 0.02, 8, 24]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.45} metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Neck connector so head never floats detached */}
      <mesh position={[0, 1.56, 0]}>
        <cylinderGeometry args={[0.068, 0.082, 0.18, 12]} />
        <meshStandardMaterial color="#c9d4e8" roughness={0.42} metalness={0.18} />
      </mesh>

      {/* Left arm (relaxed at side, connected to left shoulder) */}
      <group position={[-0.24, 1.42, 0]} rotation={[0, 0, -0.14]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.062, 0.46, 6, 10]} />
          <meshStandardMaterial color="#232e4a" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[0, -0.56, 0]}>
          <sphereGeometry args={[0.056, 12, 12]} />
          <meshStandardMaterial color="#dbe4f3" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>

      {/* Right arm (calm natural greeting pivot at right shoulder, waves outward + up) */}
      <group ref={armRef} position={[0.24, 1.42, 0]} rotation={[0, 0, 0.16]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.062, 0.46, 6, 10]} />
          <meshStandardMaterial color="#232e4a" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[0, -0.56, 0]}>
          <sphereGeometry args={[0.058, 12, 12]} />
          <meshStandardMaterial color="#dbe4f3" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>

      {/* Head (neutral stylized silhouette — zero invented real-person likeness) */}
      <mesh position={[0, 1.76, 0]}>
        <sphereGeometry args={[0.17, 20, 20]} />
        <meshStandardMaterial
          color="#d7e0ef"
          roughness={0.38}
          metalness={0.18}
          emissive={accentColor}
          emissiveIntensity={0.12}
        />
      </mesh>
    </group>
  );
}
