import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useWorld } from '../../state/worldStore';

/** Draws the four-point compass star and astrolabe rings used as floor inlay. */
function makeCompassTexture(accent: string) {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.translate(size / 2, size / 2);

  const ring = (r: number, w: number, color: string) => {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.lineWidth = w;
    ctx.strokeStyle = color;
    ctx.stroke();
  };
  ring(500, 8, '#e2b66c');
  ring(478, 2, '#e2b66c');
  ring(330, 4, accent);
  ring(170, 3, '#e2b66c');

  for (let i = 0; i < 72; i++) {
    ctx.save();
    ctx.rotate((i / 72) * Math.PI * 2);
    ctx.fillStyle = '#e2b66c';
    ctx.fillRect(-1.5, -478, 3, i % 6 === 0 ? 36 : 14);
    ctx.restore();
  }

  const star = (len: number, half: number, color: string, turn: number) => {
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate(turn + (i * Math.PI) / 2);
      ctx.beginPath();
      ctx.moveTo(0, -len);
      ctx.lineTo(half, -half);
      ctx.lineTo(0, 0);
      ctx.lineTo(-half, -half);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }
  };
  star(300, 44, '#8d6d3d', Math.PI / 4);
  star(455, 62, '#f0c674', 0);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Merges every column and arch into one geometry per material to limit draw calls. */
function makeColonnade(radius: number, columns: number, height: number) {
  const step = (Math.PI * 2) / columns;
  const halfSpan = radius * Math.sin(step / 2);
  const midR = radius * Math.cos(step / 2);
  const stone: THREE.BufferGeometry[] = [];
  const gold: THREE.BufferGeometry[] = [];
  const gems: THREE.BufferGeometry[] = [];

  for (let i = 0; i < columns; i++) {
    const a = i * step + step / 2;
    const mid = a + step / 2;
    const at = (g: THREE.BufferGeometry, y: number) => g.translate(Math.sin(a) * radius, y, Math.cos(a) * radius);
    stone.push(at(new THREE.CylinderGeometry(0.5, 0.6, 0.4, 8), 0.2));
    stone.push(at(new THREE.CylinderGeometry(0.22, 0.3, height, 10), height / 2));
    gold.push(at(new THREE.CylinderGeometry(0.42, 0.26, 0.3, 8), height));
    // Indexed like the other parts so every list can be merged.
    gems.push(at(new THREE.SphereGeometry(0.18, 4, 2).scale(1, 2.2, 1), height + 0.75));
    stone.push(
      new THREE.TorusGeometry(halfSpan, 0.2, 8, 24, Math.PI)
        .rotateY(mid)
        .translate(Math.sin(mid) * midR, height, Math.cos(mid) * midR)
    );
  }
  return { stone: mergeGeometries(stone), gold: mergeGeometries(gold), gems: mergeGeometries(gems) };
}

/**
 * Compass-star floor inlay, open stone-and-gold colonnade, and single-draw-call
 * InstancedMesh floating lantern crystals just outside the walkable radius.
 * Purely decorative: adds no obstacles.
 */
export function SanctumArchitecture({
  radius,
  accent,
  columns = 16,
  inlayRadius = radius * 0.62,
}: {
  radius: number;
  accent: string;
  columns?: number;
  inlayRadius?: number;
}) {
  const { reducedMotion } = useWorld();
  const inlay = useMemo(() => makeCompassTexture(accent), [accent]);
  const parts = useMemo(() => makeColonnade(radius, columns, 4.2), [radius, columns]);
  const lanternsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => () => Object.values(parts).forEach((g) => g.dispose()), [parts]);
  useEffect(() => () => inlay?.dispose(), [inlay]);

  useFrame((state) => {
    const mesh = lanternsRef.current;
    if (!mesh) return;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < columns; i++) {
      const a = (i / columns) * Math.PI * 2;
      const r = radius + 0.95;
      const y = 3.2 + Math.sin(t * 0.9 + i * 0.7) * 0.22;
      dummy.position.set(Math.sin(a) * r, y, Math.cos(a) * r);
      dummy.rotation.set(0, t * 0.4 + i, Math.PI / 4);
      dummy.scale.setScalar(0.16);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {inlay && (
        <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[inlayRadius, 72]} />
          <meshBasicMaterial map={inlay} transparent opacity={0.6} depthWrite={false} />
        </mesh>
      )}

      <mesh geometry={parts.stone}>
        <meshStandardMaterial color="#b7a591" roughness={0.62} metalness={0.12} />
      </mesh>
      <mesh geometry={parts.gold}>
        <meshStandardMaterial color="#d9a959" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh geometry={parts.gems}>
        <meshBasicMaterial color={accent} />
      </mesh>

      {/* Single-draw-call InstancedMesh floating twilight lantern crystals */}
      <instancedMesh ref={lanternsRef} args={[undefined, undefined, columns]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#fff4d6"
          emissive={accent}
          emissiveIntensity={1.15}
          toneMapped={false}
          roughness={0.2}
          metalness={0.7}
        />
      </instancedMesh>
    </group>
  );
}
