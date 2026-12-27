import { useMemo } from 'react';
import * as THREE from 'three';
import { getSoftParticleTexture } from './softParticleTexture';

/**
 * Reusable atmospheric twilight sky dome + distant floating islands & spires.
 * Replaces flat pitch-black voids with the warm-gold & sapphire twilight horizon
 * from the MY WORLD reference direction.
 */
export function TwilightBackdrop({
  zenith = '#081024',
  mid = '#1a2346',
  horizon = '#4e3c5c',
  glow = '#d9a466',
  showIslands = true,
  starCount = 320,
}: {
  zenith?: string;
  mid?: string;
  horizon?: string;
  glow?: string;
  showIslands?: boolean;
  starCount?: number;
}) {
  const skyTex = useMemo(() => {
    if (typeof document === 'undefined') return undefined;
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (!ctx) return undefined;
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0.0, zenith);
    g.addColorStop(0.36, mid);
    g.addColorStop(0.56, horizon);
    g.addColorStop(0.64, glow);
    g.addColorStop(0.76, '#14192e');
    g.addColorStop(1.0, '#070b17');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [zenith, mid, horizon, glow]);

  const starData = useMemo(() => {
    const arr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 46 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.48; // Upper hemisphere
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) + 4;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [starCount]);

  const particleTex = useMemo(() => getSoftParticleTexture(), []);

  const islands = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.18;
        const dist = 36 + (i % 3) * 8;
        const y = 3.5 + (i % 4) * 3.2;
        const scale = 2.4 + (i % 3) * 1.4;
        const spireH = 5 + (i % 4) * 3.8;
        return { x: Math.sin(a) * dist, y, z: Math.cos(a) * dist, scale, spireH, rot: a };
      }),
    []
  );

  return (
    <group>
      {/* Gradient Sky Dome */}
      <mesh scale={[-1, 1, 1]}>
        <sphereGeometry args={[86, 32, 20]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
      </mesh>

      {/* Upper Sky Soft Stars */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starData, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.55}
          map={particleTex}
          color="#fff4d6"
          transparent
          opacity={0.78}
          depthWrite={false}
          fog={false}
          sizeAttenuation
        />
      </points>

      {/* Distant Floating Islands & Golden-Tipped Spires */}
      {showIslands &&
        islands.map((isl, i) => (
          <group key={i} position={[isl.x, isl.y, isl.z]} rotation={[0, isl.rot, 0]}>
            {/* Tapered rocky underside */}
            <mesh position={[0, -isl.scale * 0.65, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[isl.scale, isl.scale * 1.45, 7]} />
              <meshStandardMaterial color="#181f36" roughness={0.92} metalness={0.1} />
            </mesh>
            {/* Flat terrace top */}
            <mesh position={[0, 0.15, 0]}>
              <cylinderGeometry args={[isl.scale * 1.02, isl.scale * 0.94, 0.36, 7]} />
              <meshStandardMaterial color="#232c48" roughness={0.85} metalness={0.15} />
            </mesh>
            {/* Architectural spire */}
            <mesh position={[0, isl.spireH / 2 + 0.3, 0]}>
              <cylinderGeometry args={[0.14, isl.scale * 0.28, isl.spireH, 6]} />
              <meshStandardMaterial color="#1e2744" roughness={0.55} metalness={0.45} />
            </mesh>
            {/* Subtle warm golden beacon window / lantern */}
            <mesh position={[0, isl.spireH * 0.72, 0]}>
              <sphereGeometry args={[0.24, 10, 10]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#f0c674' : '#7dd3fc'} transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
    </group>
  );
}
