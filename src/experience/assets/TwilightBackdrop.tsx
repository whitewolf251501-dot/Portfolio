import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getSoftParticleTexture } from './softParticleTexture';
import { useWorld } from '../../state/worldStore';

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uGlow;
  uniform float uTime;

  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, -1.0, 1.0);
    float absH = abs(h);

    // Rayleigh-inspired multi-stop twilight atmospheric gradient
    vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.34, absH));
    sky = mix(sky, uZenith, smoothstep(0.28, 0.92, absH));

    // Soft atmospheric horizon scattering glow band (rich indigo zenith preserved)
    float band = exp(-absH * 6.4);
    sky += uGlow * band * 0.36;

    // Directional twilight sunset/moonset scattering lobe
    vec3 sunDir = normalize(vec3(-0.35, 0.14, -0.92));
    float lobe = pow(max(dot(dir, sunDir), 0.0), 12.0);
    sky += uGlow * lobe * 0.24;

    // Drifting soft cloud bands in the twilight layer (upper hemisphere only)
    if (h > 0.03) {
      vec2 cloudUv = dir.xz / (h + 0.24) * 1.4 + vec2(uTime * 0.008, -uTime * 0.004);
      float c = fbm(cloudUv);
      float cloudMask = smoothstep(0.46, 0.78, c) * smoothstep(0.03, 0.18, h) * (1.0 - smoothstep(0.48, 0.85, h));
      vec3 cloudColor = mix(uHorizon, uGlow, 0.38);
      sky = mix(sky, cloudColor, cloudMask * 0.24);
    }

    gl_FragColor = vec4(sky, 1.0);
  }
`;

/** Deterministic noise so the skyline is identical on every visit. */
const seeded = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

/** Smooth 3D value noise + 3-octave ridged FBM computed once at mount for floating island cliffs. */
function hash3(x: number, y: number, z: number, seed: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 19.19) * 43758.5453;
  return n - Math.floor(n);
}

function fbm3(x: number, y: number, z: number, seed: number) {
  let value = 0;
  let amp = 0.52;
  let freq = 1.0;
  for (let o = 0; o < 3; o++) {
    const n = hash3(Math.round(x * freq * 6), Math.round(y * freq * 6), Math.round(z * freq * 6), seed + o * 7);
    const ridged = 1.0 - Math.abs(n * 2.0 - 1.0);
    value += amp * (ridged * 0.65 + n * 0.35);
    freq *= 2.05;
    amp *= 0.48;
  }
  return value;
}

/** Erosion-inspired layered rock that tapers downward, computed deterministically once per seed. */
function makeRock(seed: number) {
  const geo = new THREE.ConeGeometry(1, 1.65, 16, 6);
  geo.rotateX(Math.PI);
  const p = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const ridge = fbm3(v.x, v.y, v.z, seed);
    const strata = Math.sin(v.y * 9.0 + seed) * 0.06;
    const scale = 0.72 + ridge * 0.56 + strata;
    const dy = v.y < 0.75 ? (ridge - 0.5) * 0.28 : 0;
    p.setXYZ(i, v.x * scale, v.y + dy, v.z * scale);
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
  const { reducedMotion } = useWorld();
  const timeRef = useRef(0);

  const skyMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        uniforms: {
          uZenith: { value: new THREE.Color(zenith) },
          uMid: { value: new THREE.Color(mid) },
          uHorizon: { value: new THREE.Color(horizon) },
          uGlow: { value: new THREE.Color(glow) },
          uTime: { value: 0 },
        },
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
      }),
    [zenith, mid, horizon, glow]
  );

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
      skyMaterial.dispose();
    };
  }, [skyMaterial]);

  useEffect(() => {
    return () => {
      rocks.forEach((g) => g.dispose());
    };
  }, [rocks]);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    timeRef.current += Math.min(rawDelta, 0.05);
    skyMaterial.uniforms.uTime.value = timeRef.current;
  });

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
      <mesh material={skyMaterial}>
        <sphereGeometry args={[88, 36, 28]} />
      </mesh>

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
