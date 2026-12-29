import * as THREE from 'three';
import type { ThreeEvent } from '@react-three/fiber';
import { WorldLabel } from '../world/WorldLabels';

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

      {/* Recessed Luminous Energy Curtain */}
      <mesh position={[0, 2.15, 0]}>
        <planeGeometry args={[3.35, 3.7]} />
        <meshBasicMaterial color={color} transparent opacity={0.24} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 3.95, 0]}>
        <circleGeometry args={[1.68, 28, 0, Math.PI]} />
        <meshBasicMaterial color={color} transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>
      {/* Bright inner core shimmer */}
      <mesh position={[0, 2.25, 0.04]}>
        <planeGeometry args={[1.4, 3.1]} />
        <meshBasicMaterial color="#e0f2fe" transparent opacity={0.14} side={THREE.DoubleSide} />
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
