import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  varying vec2 vUv;
  varying float vRipple;

  void main() {
    vUv = uv;
    vec3 p = position;
    // Pin top edge (uv.y = 1.0) rigidly to the crossbar; sway lower hem smoothly
    float hang = 1.0 - uv.y;
    float sway = sin(uTime * 1.35 + uPhase + p.y * 1.9) * 0.14 * hang * hang;
    float flutter = sin(uTime * 2.6 + uPhase * 1.7 + p.x * 5.0 + p.y * 3.1) * 0.035 * hang;
    p.z += sway + flutter;
    p.x += sin(uTime * 0.9 + uPhase) * 0.03 * hang;
    vRipple = sway * 3.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uBaseColor;
  uniform vec3 uTrimColor;
  varying vec2 vUv;
  varying float vRipple;

  void main() {
    // Tapered bottom swallowtail chevron cut
    float tail = abs(vUv.x - 0.5) * 0.55;
    if (vUv.y < tail * 0.55) discard;

    // Woven vertical gradient + delicate gold edge trim + center emblem stripe
    vec3 col = mix(uBaseColor * 0.65, uBaseColor, vUv.y);
    float sideBorder = smoothstep(0.08, 0.03, vUv.x) + smoothstep(0.92, 0.97, vUv.x);
    float bottomBorder = smoothstep(tail * 0.55 + 0.06, tail * 0.55 + 0.015, vUv.y);
    float centerStripe = smoothstep(0.045, 0.012, abs(vUv.x - 0.5)) * smoothstep(0.22, 0.78, vUv.y);
    float trim = clamp(sideBorder + bottomBorder * 0.85 + centerStripe * 0.45, 0.0, 1.0);
    col = mix(col, uTrimColor, trim * 0.85);
    // Subtle fold shading from vertex wave
    col *= (0.94 + vRipple * 0.18);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function SanctumBanner({
  position,
  rotationY = 0,
  baseColor = '#1c2b52',
  trimColor = '#f0c674',
  phase = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
  baseColor?: string;
  trimColor?: string;
  phase?: number;
}) {
  const { reducedMotion } = useWorld();
  const timeRef = useRef(0);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: phase },
          uBaseColor: { value: new THREE.Color(baseColor) },
          uTrimColor: { value: new THREE.Color(trimColor) },
        },
        side: THREE.DoubleSide,
      }),
    [baseColor, trimColor, phase]
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    timeRef.current += Math.min(rawDelta, 0.05);
    material.uniforms.uTime.value = timeRef.current;
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Brass hanging rod */}
      <mesh position={[0, 1.15, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.92, 8]} />
        <meshStandardMaterial color="#d9a959" metalness={0.85} roughness={0.28} />
      </mesh>
      {/* Vertex-swayed silk pennant */}
      <mesh material={material}>
        <planeGeometry args={[0.74, 2.3, 6, 14]} />
      </mesh>
    </group>
  );
}

/**
 * Ring of lightweight GLSL vertex-swayed decorative pennants mounted just inside
 * the sanctum perimeter. Zero cloth physics solver; pauses under reducedMotion.
 */
export function SanctumBannerRing({
  radius = 20.6,
  count = 8,
  height = 3.05,
  baseColor = '#1c2b52',
  trimColor = '#f0c674',
}: {
  radius?: number;
  count?: number;
  height?: number;
  baseColor?: string;
  trimColor?: string;
}) {
  const banners = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + Math.PI / count;
        return {
          x: Math.sin(a) * radius,
          z: Math.cos(a) * radius,
          rotY: a + Math.PI,
          phase: i * 0.85,
        };
      }),
    [radius, count]
  );

  return (
    <group>
      {banners.map((b, i) => (
        <SanctumBanner
          key={i}
          position={[b.x, height, b.z]}
          rotationY={b.rotY}
          baseColor={baseColor}
          trimColor={trimColor}
          phase={b.phase}
        />
      ))}
    </group>
  );
}
