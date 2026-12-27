import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';
import { soundEngine } from '../audio/soundEngine';
import { SafeHDRI } from '../assets/AssetEnvironment';
import { TwilightBackdrop } from '../assets/TwilightBackdrop';
import { HumanVariantStandIn } from '../assets/HumanVariantStandIn';
import { getSoftParticleTexture } from '../assets/softParticleTexture';

// Calm, natural Owner Introduction sequence:
// 0.0 - 1.2s : Subtle twilight void & gentle particle rise
// 1.2 - 2.6s : Human Shlok stand-in materializes facing the visitor on a warm gold dais
// 2.6s+      : Gentle, anatomically calm greeting wave + idle breathing while visitor
//              chooses: EXPLORE IN 3D | EXPLORE IN 2D | GUIDED TOUR
// Zero punching, zero distorted fingers, zero exaggerated wrist rotation.

export function OpeningCinematic({ onComplete: _onComplete }: { onComplete: (label?: string) => void }) {
  const { camera } = useThree();
  const { reducedMotion } = useWorld();
  const elapsed = useRef(0);
  const greeted = useRef(false);
  const hostRef = useRef<THREE.Group>(null);
  const particleTex = useMemo(() => getSoftParticleTexture(), []);

  const particles = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = -1 + Math.random() * 10;
      arr[i * 3 + 2] = -6 + Math.random() * 10;
    }
    return arr;
  }, []);

  useEffect(() => {
    camera.position.set(0, 1.9, 5.8);
    camera.lookAt(0, 0.92, 0);
    soundEngine.preloadAll();
  }, [camera]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsed.current += dt;
    const t = elapsed.current;

    if (!reducedMotion) {
      // Gentle slow camera settle framing Shlok cleanly above the welcome card
      const settle = THREE.MathUtils.clamp(t / 2.2, 0, 1);
      camera.position.z = THREE.MathUtils.lerp(6.8, 5.5, 1 - Math.pow(1 - settle, 3));
      camera.position.y = THREE.MathUtils.lerp(2.2, 1.75, 1 - Math.pow(1 - settle, 3));
      camera.lookAt(0, 0.9, 0);
    }

    if (hostRef.current) {
      const reveal = reducedMotion ? 1 : THREE.MathUtils.clamp((t - 0.4) / 1.1, 0, 1);
      const eased = 1 - Math.pow(1 - reveal, 3);
      hostRef.current.scale.setScalar(0.85 + eased * 0.15);
      hostRef.current.position.y = (1 - eased) * -0.4;
    }

    if (t > 1.8 && !greeted.current) {
      greeted.current = true;
      soundEngine.playSelect();
    }
    void state;
  });

  return (
    <group>
      <fog attach="fog" args={['#141c38', 12, 48]} />
      <TwilightBackdrop zenith="#091024" mid="#1a254b" horizon="#4b3a60" glow="#d9a466" showIslands />
      <SafeHDRI file="/assets/textures/studio_small_09_1k.hdr" intensity={0.8} />
      <ambientLight intensity={0.55} color="#e0e7ff" />
      <directionalLight position={[6, 10, 8]} intensity={1.3} color="#fde6bd" />
      <pointLight position={[-4, 4, 4]} intensity={1.8} color="#7dd3fc" distance={14} />

      {/* Arrival dais */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[2.8, 3.2, 0.25, 36]} />
        <meshStandardMaterial color="#1f2842" roughness={0.5} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.75, 0.06, 8, 48]} />
        <meshBasicMaterial color="#f0c674" transparent opacity={0.75} />
      </mesh>

      {/* Soft ambient particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          map={particleTex}
          color="#fff4d6"
          transparent
          opacity={0.55}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      {/* Human Shlok Welcome Character (calm greeting wave, no punch, no distortion) */}
      <group ref={hostRef}>
        <HumanVariantStandIn accentColor="#f0c674" greeting={!reducedMotion} scale={1.15} />
      </group>
    </group>
  );
}
