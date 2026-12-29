import React, { Suspense, useEffect, useMemo } from 'react';
import { useAnimations, useGLTF } from '@react-three/drei';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as THREE from 'three';

// Verified CC0 1.0 asset: Tomás Laulhé (Quaternius), modified by Don McCurdy
// Verified 14 baked clips: Dance, Death, Idle, Jump, No, Punch, Running, Sitting, Standing, ThumbsUp, Walking, WalkJump, Wave, Yes
// Note: Used strictly as an animated temporary station rig until Shlok supplies final likeness models.

class AvatarErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function RobotInner({
  accentColor,
  greeting,
  scale = 0.62,
}: {
  accentColor: string;
  greeting: boolean;
  scale?: number;
}) {
  const { scene, animations } = useGLTF('/assets/characters/robot-expressive.glb');
  // cloneSkinned ensures each agent instance owns its own independent skeleton/bones
  const cloned = useMemo(() => cloneSkinned(scene), [scene]);
  const { actions } = useAnimations(animations, cloned);

  useEffect(() => {
    const tint = new THREE.Color(accentColor);
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (mesh.material && (mesh.material as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          if (mesh.name.toLowerCase().includes('head') || mesh.name.toLowerCase().includes('torso')) {
            mat.emissive = tint;
            mat.emissiveIntensity = 0.14;
          }
          mesh.material = mat;
        }
      }
    });
  }, [cloned, accentColor]);

  useEffect(() => {
    const targetName = greeting ? 'Wave' : 'Idle';
    const fallbackName = 'Standing';
    const action = actions[targetName] || actions[fallbackName] || actions['Idle'];
    if (!action) return;
    action.reset().fadeIn(0.35).play();
    return () => {
      action.fadeOut(0.25);
    };
  }, [actions, greeting]);

  return <primitive object={cloned} scale={scale} position={[0, 0.2, 0]} />;
}

export function AnimatedRobotAvatar({
  accentColor,
  greeting = false,
  scale = 0.62,
}: {
  accentColor: string;
  greeting?: boolean;
  scale?: number;
}) {
  const fallback = (
    <group>
      <mesh position={[0, 1.15, 0]}>
        <capsuleGeometry args={[0.32, 0.9, 6, 12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.45} roughness={0.3} emissive={accentColor} emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 2.05, 0]}>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color="#f8fafc" emissive={accentColor} emissiveIntensity={0.4} roughness={0.25} />
      </mesh>
    </group>
  );

  return (
    <AvatarErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <RobotInner accentColor={accentColor} greeting={greeting} scale={scale} />
      </Suspense>
    </AvatarErrorBoundary>
  );
}
