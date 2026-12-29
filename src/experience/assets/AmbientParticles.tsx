import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';

const VERTEX_SHADER = /* glsl */ `
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSize;

  uniform float uTime;
  uniform float uSpreadY;
  uniform float uIsRain;
  uniform float uPixelRatio;

  varying float vAlpha;

  void main() {
    vec3 p = position;
    if (uIsRain > 0.5) {
      // Gentle falling twilight rain/mist loop on GPU (zero CPU loop)
      p.y = mod(p.y - uTime * (4.2 + aSpeed * 2.2), uSpreadY);
      p.x += sin(aPhase + uTime * 0.4) * 0.15;
    } else {
      // Smooth floating sinusoidal mote drift + gentle rise
      p.y = mod(p.y + uTime * (0.14 + aSpeed * 0.22), uSpreadY) + 0.4;
      p.x += sin(uTime * (0.35 + aSpeed * 0.25) + aPhase) * 0.55;
      p.z += cos(uTime * (0.30 + aSpeed * 0.20) + aPhase * 1.3) * 0.55;
    }

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    float dist = max(-mvPos.z, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (180.0 / dist), 1.5, 22.0);
    gl_Position = projectionMatrix * mvPos;

    float twinkle = uIsRain > 0.5 ? 0.65 : (0.55 + 0.45 * sin(uTime * 1.7 + aPhase * 3.1));
    float heightFade = smoothstep(0.0, 1.2, p.y) * (1.0 - smoothstep(uSpreadY - 2.0, uSpreadY + 0.4, p.y));
    vAlpha = twinkle * heightFade;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uIsRain;

  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float mask;
    if (uIsRain > 0.5) {
      // Soft vertical rain/mist streak
      float sx = smoothstep(0.14, 0.0, abs(uv.x));
      float sy = smoothstep(0.5, 0.1, abs(uv.y));
      mask = sx * sy;
    } else {
      // Soft radial glowing orb
      float d = length(uv);
      mask = smoothstep(0.5, 0.08, d);
    }
    gl_FragColor = vec4(uColor, mask * vAlpha * uOpacity);
  }
`;

const seeded = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Reusable GPU vertex-animated GLSL particle system (motes or gentle rain streaks).
 * Zero CPU per-particle updates in useFrame; scales cleanly by quality tier;
 * pauses under reducedMotion; explicitly disposes GPU resources.
 */
export function AmbientParticles({
  count = 240,
  spreadX = 44,
  spreadY = 14,
  color = '#fff1cf',
  opacity = 0.62,
  size = 0.34,
  mode = 'motes',
  seedOffset = 0,
}: {
  count?: number;
  spreadX?: number;
  spreadY?: number;
  color?: string;
  opacity?: number;
  size?: number;
  mode?: 'motes' | 'rain';
  seedOffset?: number;
}) {
  const { quality, reducedMotion } = useWorld();
  const timeRef = useRef(0);

  const scaledCount = useMemo(() => {
    const mult = quality === 'high' ? 1 : quality === 'medium' ? 0.6 : 0.3;
    return Math.max(24, Math.round(count * mult));
  }, [count, quality]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(scaledCount * 3);
    const phases = new Float32Array(scaledCount);
    const speeds = new Float32Array(scaledCount);
    const sizes = new Float32Array(scaledCount);

    for (let i = 0; i < scaledCount; i++) {
      const k = i + seedOffset * 1000;
      positions[i * 3] = (seeded(k * 3 + 1) - 0.5) * spreadX;
      positions[i * 3 + 1] = seeded(k * 3 + 2) * spreadY;
      positions[i * 3 + 2] = (seeded(k * 3 + 3) - 0.5) * spreadX;
      phases[i] = seeded(k * 7 + 5) * Math.PI * 2;
      speeds[i] = 0.4 + seeded(k * 11 + 7) * 0.9;
      sizes[i] = size * (0.65 + seeded(k * 13 + 9) * 0.85);
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [scaledCount, spreadX, spreadY, size, seedOffset]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color(color) },
          uOpacity: { value: opacity },
          uSpreadY: { value: spreadY },
          uIsRain: { value: mode === 'rain' ? 1 : 0 },
          uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [color, opacity, spreadY, mode]
  );

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    timeRef.current += Math.min(rawDelta, 0.05);
    material.uniforms.uTime.value = timeRef.current;
  });

  return <points geometry={geometry} material={material} />;
}
