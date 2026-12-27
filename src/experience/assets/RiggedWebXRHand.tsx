import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';

// Verified bone names inspected directly from public/assets/hand/generic-hand-right.glb (MIT, © 2019 Amazon)
// Note: GLB has 1 skin & 0 baked animations; finger curling is driven procedurally on real skeletal joints.
const FINGER_BONES = [
  { key: 'pinky', order: 1, joints: ['pinky-finger-phalanx-proximal', 'pinky-finger-phalanx-intermediate', 'pinky-finger-phalanx-distal'] },
  { key: 'ring', order: 2, joints: ['ring-finger-phalanx-proximal', 'ring-finger-phalanx-intermediate', 'ring-finger-phalanx-distal'] },
  { key: 'middle', order: 3, joints: ['middle-finger-phalanx-proximal', 'middle-finger-phalanx-intermediate', 'middle-finger-phalanx-distal'] },
  { key: 'index', order: 4, joints: ['index-finger-phalanx-proximal', 'index-finger-phalanx-intermediate', 'index-finger-phalanx-distal'] },
];

const THUMB_JOINTS = ['thumb-phalanx-proximal', 'thumb-phalanx-distal'];

interface BoneEntry {
  bone: THREE.Object3D;
  restQuat: THREE.Quaternion;
}

export function RiggedWebXRHand({
  remainingRef,
}: {
  remainingRef: React.MutableRefObject<number>;
}) {
  const { scene } = useGLTF('/assets/hand/generic-hand-right.glb');
  const cloned = useMemo(() => cloneSkinned(scene), [scene]);

  const fingerBones = useRef<Record<string, BoneEntry[]>>({});
  const thumbBones = useRef<BoneEntry[]>([]);
  const curlState = useRef<Record<string, number>>({ pinky: 0, ring: 0, middle: 0, index: 0, thumb: 0 });
  const tempQuat = useMemo(() => new THREE.Quaternion(), []);
  const tempEuler = useMemo(() => new THREE.Euler(), []);

  useEffect(() => {
    // Subtle luminous stone/metal finish aligned with art direction
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: '#e2e8f0',
          metalness: 0.42,
          roughness: 0.28,
          emissive: '#5ce1e6',
          emissiveIntensity: 0.18,
        });
      }
    });

    cloned.updateMatrixWorld(true);
    const map: Record<string, BoneEntry[]> = {};
    for (const f of FINGER_BONES) {
      map[f.key] = f.joints
        .map((name) => cloned.getObjectByName(name))
        .filter((b): b is THREE.Object3D => !!b)
        .map((bone) => ({ bone, restQuat: bone.quaternion.clone() }));
    }
    fingerBones.current = map;

    thumbBones.current = THUMB_JOINTS.map((name) => cloned.getObjectByName(name))
      .filter((b): b is THREE.Object3D => !!b)
      .map((bone) => ({ bone, restQuat: bone.quaternion.clone() }));
  }, [cloned]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const remaining = remainingRef.current;

    for (const f of FINGER_BONES) {
      const target = remaining < f.order || remaining === 0 ? 1 : 0;
      curlState.current[f.key] = THREE.MathUtils.lerp(curlState.current[f.key], target, dt * 10);
      const amt = curlState.current[f.key];
      const entries = fingerBones.current[f.key] ?? [];
      entries.forEach((entry, idx) => {
        const angle = amt * (idx === 0 ? 1.25 : idx === 1 ? 1.15 : 0.85);
        tempEuler.set(-angle, 0, 0);
        tempQuat.setFromEuler(tempEuler);
        entry.bone.quaternion.copy(entry.restQuat).multiply(tempQuat);
      });
    }

    const thumbTarget = remaining === 0 ? 1 : 0;
    curlState.current.thumb = THREE.MathUtils.lerp(curlState.current.thumb, thumbTarget, dt * 10);
    const tAmt = curlState.current.thumb;
    thumbBones.current.forEach((entry, idx) => {
      const angle = tAmt * (idx === 0 ? 0.75 : 0.85);
      tempEuler.set(-angle * 0.65, 0, angle * 0.55);
      tempQuat.setFromEuler(tempEuler);
      entry.bone.quaternion.copy(entry.restQuat).multiply(tempQuat);
    });
  });

  // Orient upright with palm facing visitor camera (+Z) at a guaranteed prominent hero scale (~3.4 units tall)
  return <primitive object={cloned} scale={16.5} rotation={[Math.PI, Math.PI * 0.5, 0]} position={[0, -1.45, 0]} />;
}
