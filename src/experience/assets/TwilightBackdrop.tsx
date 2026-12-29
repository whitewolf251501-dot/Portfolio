import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { getSoftParticleTexture } from './softParticleTexture';

/** Deterministic noise so the skyline is identical on every visit. */
const seeded = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

/** Low-poly rock that tapers downward, with an irregular silhouette. */
function makeRock(seed: number) {
  const geo = new THREE.ConeGeometry(1, 1.5, 11, 4);
  geo.rotateX(Math.PI);
  const p = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // Jitter is keyed on position so duplicated seam vertices stay welded.
    const k = seeded(seed + Math.round(v.x * 50) * 3 + Math.round(v.y * 50) * 7 + Math.round(v.z * 50) * 11);
    const s = 0.72 + k * 0.6;
    p.setXYZ(i, v.x * s, v.y + (v.y < 0.7 ? (k - 0.5) * 0.3 : 0), v.z * s);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Twilight sky dome, stars, cloud banks and distant floating citadels.
 * Distant geometry is tinted toward the horizon colour to fake aerial perspective.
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
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 512;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.0, zenith);
    g.addColorStop(0.28, mid);
    g.addColorStop(0.42, horizon);
    g.addColorStop(0.49, glow);
    g.addColorStop(0.56, horizon);
    g.addColorStop(0.75, mid);
    g.addColorStop(1.0, zenith);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 512);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [zenith, mid, horizon, glow]);

  const starData = useMemo(() => {
    const arr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 62 + seeded(i) * 20;
      const theta = seeded(i + 1000) * Math.PI * 2;
      const phi = seeded(i + 2000) * Math.PI * 0.4;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) + 4;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [starCount]);

  const softTex = useMemo(() => getSoftParticleTexture(), []);
  const rocks = useMemo(() => [makeRock(3), makeRock(19), makeRock(41)], []);

  useEffect(() => {
    return () => {
      skyTex?.dispose();
    };
  }, [skyTex]);

  useEffect(() => {
    return () => {
      rocks.forEach((g) => g.dispose());
    };
  }, [rocks]);

  const palette = useMemo(() => {
    const haze = new THREE.Color(horizon);
    const tint = (hex: string, t: number) => new THREE.Color(hex).lerp(haze, t);
    return [0.18, 0.34, 0.5].map((t) => ({
      rock: tint('#2a2233', t),
      stone: tint('#c9a98a', t + 0.12),
      roof: tint('#e8bd72', t * 0.5),
    }));
  }, [horizon]);

  const islands = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + seeded(i + 5) * 0.3;
        const layer = i % 3;
        const dist = 40 + layer * 11;
        const scale = 2.6 + seeded(i + 9) * 3.2;
        const towers = Array.from({ length: 3 + Math.floor(seeded(i + 13) * 4) }, (_, t) => ({
          x: (seeded(i * 31 + t) - 0.5) * scale * 1.2,
          z: (seeded(i * 37 + t) - 0.5) * scale * 1.2,
          h: scale * (0.45 + seeded(i * 41 + t) * (t === 0 ? 2.1 : 1.1)),
          w: scale * (0.08 + seeded(i * 43 + t) * 0.1),
        }));
        return { x: Math.sin(a) * dist, z: Math.cos(a) * dist, y: -2 + seeded(i + 21) * 15, scale, layer, towers };
      }),
    []
  );

  return (
    <group>
      {skyTex && (
        <mesh>
          <sphereGeometry args={[88, 32, 24]} />
          <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} fog={false} />
        </mesh>
      )}

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starData, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.5} map={softTex} color="#fff4d6" transparent opacity={0.8} depthWrite={false} fog={false} />
      </points>

      {showIslands &&
        islands.map((isl, i) => {
          const c = palette[isl.layer];
          return (
            <group key={i} position={[isl.x, isl.y, isl.z]}>
              <mesh geometry={rocks[i % 3]} position={[0, -isl.scale * 0.75, 0]} scale={isl.scale}>
                <meshLambertMaterial color={c.rock} emissive={c.rock} emissiveIntensity={0.55} flatShading fog={false} />
              </mesh>
              {isl.towers.map((t, k) => (
                <group key={k} position={[t.x, 0, t.z]}>
                  <mesh position={[0, t.h / 2, 0]}>
                    <cylinderGeometry args={[t.w * 0.75, t.w, t.h, 8]} />
                    <meshLambertMaterial color={c.stone} fog={false} />
                  </mesh>
                  <mesh position={[0, t.h + t.w * 1.6, 0]}>
                    <coneGeometry args={[t.w * 1.25, t.w * 3.2, 8]} />
                    <meshBasicMaterial color={c.roof} fog={false} />
                  </mesh>
                  <sprite position={[0, t.h * 0.7, 0]} scale={t.w * 3}>
                    <spriteMaterial map={softTex} color="#ffd795" transparent opacity={0.55} depthWrite={false} fog={false} />
                  </sprite>
                </group>
              ))}
              {/* Cloud bank wrapping the island base */}
              <sprite position={[0, -isl.scale * 1.1, 0]} scale={[isl.scale * 6, isl.scale * 1.7, 1]}>
                <spriteMaterial map={softTex} color={glow} transparent opacity={0.22} depthWrite={false} fog={false} />
              </sprite>
            </group>
          );
        })}
    </group>
  );
}
