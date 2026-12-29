import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uOpacity;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    // Soft edge falloff so beam never reads as a hard cylinder silhouette
    float rim = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.7);
    // Smooth vertical fade at bottom and sky fade-out at top
    float vertFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.38, 1.0, vUv.y));
    // Gentle rising light wisps
    float wisp = 0.72 + 0.28 * noise(vec2(vUv.x * 6.0, vUv.y * 4.5 - uTime * 0.45));
    float wisp2 = 0.8 + 0.2 * noise(vec2(vUv.x * 12.0 + 1.7, vUv.y * 7.0 - uTime * 0.28));
    float alpha = rim * vertFade * wisp * wisp2 * uOpacity;
    gl_FragColor = vec4(uColor * (1.0 + rim * 0.25), alpha);
  }
`;

/**
 * Lightweight fake volumetric god-ray cone using Fresnel edge fade and scrolling noise.
 * Single draw call per beam, zero ray-marching, reducedMotion-safe, explicit disposal.
 */
export function VolumetricBeam({
  position = [0, 14, 0],
  topRadius = 0.25,
  bottomRadius = 1.15,
  height = 26,
  color = '#6bc4ff',
  opacity = 0.28,
}: {
  position?: [number, number, number];
  topRadius?: number;
  bottomRadius?: number;
  height?: number;
  color?: string;
  opacity?: number;
}) {
  const { reducedMotion } = useWorld();
  const timeRef = useRef(0);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uTime: { value: 0 },
          uOpacity: { value: opacity },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    [color, opacity]
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    timeRef.current += Math.min(rawDelta, 0.05);
    material.uniforms.uTime.value = timeRef.current;
  });

  return (
    <mesh position={position} material={material}>
      <cylinderGeometry args={[topRadius, bottomRadius, height, 24, 1, true]} />
    </mesh>
  );
}
