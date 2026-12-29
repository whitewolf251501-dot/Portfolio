import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { WorldLabel } from '../world/WorldLabels';
import { useWorld } from '../../state/worldStore';

const PORTAL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PORTAL_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  varying vec2 vUv;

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

  void main() {
    vec2 centered = vUv - vec2(0.5, 0.48);
    float dist = length(centered * vec2(1.25, 1.0));
    float ripple = sin(dist * 18.0 - uTime * 2.1) * 0.5 + 0.5;
    float wisp = noise(vec2(vUv.x * 5.0 + sin(uTime * 0.35) * 0.4, vUv.y * 6.0 - uTime * 0.7));
    float rim = smoothstep(0.18, 0.52, dist);
    float core = 1.0 - smoothstep(0.0, 0.48, dist);
    vec3 col = mix(vec3(0.9, 0.96, 1.0), uColor, smoothstep(0.05, 0.5, dist));
    col += uColor * ripple * 0.22;
    float alpha = clamp((0.20 + wisp * 0.24 + rim * 0.24 + core * 0.14) * (1.0 - smoothstep(0.56, 0.74, dist)), 0.0, 0.65);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Ornate stone-and-gold arched gateway portal matching the MY WORLD reference art.
 * Replaces flat grey rectangular doorways with layered columns, curved arch crown,
 * glowing keystone, recessed luminous energy curtain, and threshold ring.
 */
export function ArchPortal({
  position,
  rotation = [0, 0, 0],
  color,
  symbol,
  label,
  sublabel,
  scale = 1,
  enableLocalLight = false,
  onPointerDown,
  onClick,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  color: string;
  symbol?: string;
  label: string;
  sublabel?: string;
  scale?: number;
  enableLocalLight?: boolean;
  onPointerDown?: (e: ThreeEvent<PointerEvent>) => void;
  onClick?: (e: ThreeEvent<MouseEvent>) => void;
}) {
  const { reducedMotion } = useWorld();
  const timeRef = useRef(0);
  const portalMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: PORTAL_VERT,
        fragmentShader: PORTAL_FRAG,
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uTime: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [color]
  );

  useEffect(() => () => portalMat.dispose(), [portalMat]);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    timeRef.current += Math.min(rawDelta, 0.05);
    portalMat.uniforms.uTime.value = timeRef.current;
  });

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onPointerDown={onPointerDown}
      onClick={onClick}
    >
      {/* Stepped stone dais */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[5.4, 0.28, 2.2]} />
        <meshStandardMaterial color="#1f2842" roughness={0.62} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[4.6, 0.08, 1.7]} />
        <meshStandardMaterial color="#2c3554" roughness={0.5} metalness={0.45} />
      </mesh>

      {/* Left & right fluted stone pillars with gold caps */}
      {[-2.0, 2.0].map((px, i) => (
        <group key={i} position={[px, 0.3, 0]}>
          <mesh position={[0, 1.9, 0]}>
            <cylinderGeometry args={[0.34, 0.42, 3.8, 12]} />
            <meshStandardMaterial color="#283250" roughness={0.55} metalness={0.42} />
          </mesh>
          {/* Base collar */}
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.5, 0.56, 0.36, 12]} />
            <meshStandardMaterial color="#b98a41" roughness={0.35} metalness={0.78} />
          </mesh>
          {/* Capital collar */}
          <mesh position={[0, 3.72, 0]}>
            <cylinderGeometry args={[0.52, 0.4, 0.28, 12]} />
            <meshStandardMaterial color="#d9a959" roughness={0.32} metalness={0.82} />
          </mesh>
        </group>
      ))}

      {/* Curved Stone Arch Crown */}
      <mesh position={[0, 3.95, 0]}>
        <torusGeometry args={[2.0, 0.32, 12, 32, Math.PI]} />
        <meshStandardMaterial color="#2a3556" roughness={0.48} metalness={0.5} />
      </mesh>
      {/* Inner Gold Trim Arch */}
      <mesh position={[0, 3.95, 0]}>
        <torusGeometry args={[1.68, 0.09, 10, 36, Math.PI]} />
        <meshStandardMaterial color="#f0c674" emissive="#d9a959" emissiveIntensity={0.35} roughness={0.28} metalness={0.85} />
      </mesh>
      {/* Keystone Diamond (selective bloom highlight above 1.0 luminance) */}
      <mesh position={[0, 5.95, 0.12]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.42, 0.42, 0.38]} />
        <meshStandardMaterial color="#f5d38c" emissive={color} emissiveIntensity={1.25} toneMapped={false} metalness={0.8} roughness={0.22} />
      </mesh>

      {/* Recessed Animated GLSL Energy Curtain */}
      <mesh position={[0, 2.15, 0]} material={portalMat}>
        <planeGeometry args={[3.35, 3.7]} />
      </mesh>
      <mesh position={[0, 3.95, 0]} material={portalMat}>
        <circleGeometry args={[1.68, 28, 0, Math.PI]} />
      </mesh>

      {/* Optional local light (disabled by default to keep dynamic light count bounded) */}
      {enableLocalLight && (
        <pointLight position={[0, 2.4, 1.4]} intensity={1.8} color={color} distance={8} />
      )}

      {/* Crisp World Label */}
      <WorldLabel position={[0, 6.75, 0]}>
        <div className="pointer-events-none flex flex-col items-center rounded-lg border border-amber-200/30 bg-[#0b1224]/88 px-3 py-1 text-center shadow-lg backdrop-blur-sm">
          <span className="text-[11px] font-semibold tracking-wider text-amber-50 whitespace-nowrap">
            {symbol ? <span style={{ color }} className="mr-1">{symbol}</span> : null}
            {label}
          </span>
          {sublabel && (
            <span className="text-[9px] text-slate-300 whitespace-nowrap">{sublabel}</span>
          )}
        </div>
      </WorldLabel>
    </group>
  );
}
