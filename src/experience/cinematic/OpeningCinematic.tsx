import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';
import { soundEngine } from '../audio/soundEngine';
import { SafeHDRI } from '../assets/AssetEnvironment';
import { RiggedWebXRHand } from '../assets/RiggedWebXRHand';
import { getSoftParticleTexture } from '../assets/softParticleTexture';

// Timeline (seconds): total ~11.4s, always skippable immediately
// 0.0 - 2.0 : Tiny white particles materialize & gather in dark void
// 2.0 - 3.6 : Rigged WebXR hand (MIT .glb) forms, approaches camera & waves
// 3.6 - 7.0 : Real skeletal finger countdown 5 -> 4 -> 3 -> 2 -> 1 -> Fist
// 7.0 - 7.8 : Fist punches forward through HDRI-lit translucent glass pane
// 7.8 - 9.4 : Pre-choreographed shards burst toward camera & dissolve to energy
// 9.4 - 11.4: Light tunnel travel -> arrive in Central Hub with WELCOME TO MY WORLD

class HandErrorBoundary extends React.Component<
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

export function OpeningCinematic({ onComplete }: { onComplete: (label?: string) => void }) {
  const { camera } = useThree();
  const { reducedMotion } = useWorld();
  const elapsed = useRef(0);
  const lastTick = useRef(6);
  const shattered = useRef(false);
  const finished = useRef(false);
  const remainingRef = useRef(5);

  const handGroup = useRef<THREE.Group>(null);
  const glassRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.InstancedMesh>(null);
  const tunnelRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Void particles converging into hand region
  const particleData = useMemo(() => {
    const count = 480;
    const base = new Float32Array(count * 3);
    const target = new Float32Array(count * 3);
    const curr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      base[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      base[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      base[i * 3 + 2] = r * Math.cos(phi) - 2;
      // Sculpted palm + finger band cluster
      const band = i % 5;
      if (band === 0) {
        target[i * 3] = (Math.random() - 0.5) * 1.15;
        target[i * 3 + 1] = (Math.random() - 0.5) * 0.95;
      } else {
        target[i * 3] = -0.5 + (band - 1) * 0.34 + (Math.random() - 0.5) * 0.14;
        target[i * 3 + 1] = 0.35 + Math.random() * 0.85;
      }
      target[i * 3 + 2] = (Math.random() - 0.5) * 0.25;
      curr[i * 3] = base[i * 3];
      curr[i * 3 + 1] = base[i * 3 + 1];
      curr[i * 3 + 2] = base[i * 3 + 2];
    }
    return { count, base, target, curr };
  }, []);

  // Glass shard choreography data
  const shardMeta = useMemo(() => {
    const count = 56;
    return Array.from({ length: count }, () => ({
      pos: new THREE.Vector3((Math.random() - 0.5) * 3.8, (Math.random() - 0.5) * 2.8, 0.2),
      vel: new THREE.Vector3(
        (Math.random() - 0.5) * 6.8,
        (Math.random() - 0.5) * 5.2,
        4.6 + Math.random() * 6.2
      ),
      rot: new THREE.Vector3(Math.random() * 4, Math.random() * 4, Math.random() * 4),
      scale: 0.12 + Math.random() * 0.34,
    }));
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particleTex = useMemo(() => getSoftParticleTexture(), []);

  useEffect(() => {
    camera.position.set(0, 0.2, 6.2);
    camera.lookAt(0, 0.2, 0);
    soundEngine.preloadAll();
    if (reducedMotion) {
      const id = setTimeout(() => {
        if (!finished.current) {
          finished.current = true;
          onComplete('WELCOME TO MY WORLD');
        }
      }, 900);
      return () => clearTimeout(id);
    }
  }, [camera, reducedMotion, onComplete]);

  useFrame((_, rawDelta) => {
    if (finished.current || reducedMotion) return;
    const dt = Math.min(rawDelta, 0.15);
    elapsed.current += dt;
    const t = elapsed.current;

    // 1. Gather particles -> hand silhouette -> burst on shatter
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const gather = THREE.MathUtils.clamp((t - 0.35) / 1.8, 0, 1);
      const easeGather = gather * gather * (3 - 2 * gather);
      const burst = t > 7.75 ? THREE.MathUtils.clamp((t - 7.75) / 1.8, 0, 1) : 0;

      for (let i = 0; i < particleData.count; i++) {
        const ix = i * 3;
        const x = THREE.MathUtils.lerp(particleData.base[ix], particleData.target[ix], easeGather);
        const y = THREE.MathUtils.lerp(particleData.base[ix + 1], particleData.target[ix + 1], easeGather);
        const z = THREE.MathUtils.lerp(particleData.base[ix + 2], particleData.target[ix + 2], easeGather);
        arr[ix] = x + Math.sin(t * 0.9 + i) * 0.06 + burst * (particleData.base[ix] * 0.65);
        arr[ix + 1] = y + Math.cos(t * 0.8 + i) * 0.06 + burst * (particleData.base[ix + 1] * 0.55);
        arr[ix + 2] = z + burst * 8.2;
      }
      posAttr.needsUpdate = true;
    }

    // 2. Rigged hand reveal, wave, countdown & fist punch
    if (handGroup.current) {
      const handIn = THREE.MathUtils.clamp((t - 0.8) / 1.1, 0, 1);
      const scale = THREE.MathUtils.lerp(0.35, 1.0, handIn);
      handGroup.current.scale.setScalar(t > 8.1 ? Math.max(0.001, 1 - (t - 8.1) * 1.4) : scale);

      const waveAmt = t >= 1.9 && t <= 3.5 ? Math.sin((t - 1.9) * 8) * 0.24 : 0;
      handGroup.current.rotation.z = waveAmt;

      const approach = THREE.MathUtils.lerp(-1.8, 0.55, handIn);
      const punch =
        t >= 7.0 ? Math.sin(THREE.MathUtils.clamp((t - 7.0) / 0.55, 0, 1) * Math.PI * 0.5) * 3.1 : 0;
      handGroup.current.position.set(0, -0.1, approach + punch);

      const remaining =
        t < 4.2 ? 5 : t < 4.9 ? 4 : t < 5.6 ? 3 : t < 6.3 ? 2 : t < 6.9 ? 1 : 0;
      remainingRef.current = remaining;

      if (remaining < lastTick.current && remaining <= 5 && remaining >= 1) {
        lastTick.current = remaining;
        soundEngine.playCountdownTick(remaining);
      }
    }

    // 3. HDRI-lit glass pane & controlled shatter
    if (glassRef.current) {
      glassRef.current.visible = t > 2.2 && t < 7.75;
    }
    if (t >= 7.7 && !shattered.current) {
      shattered.current = true;
      soundEngine.playGlassShatter();
    }

    if (shardsRef.current) {
      const active = t >= 7.7;
      shardsRef.current.visible = active;
      if (active) {
        const st = t - 7.7;
        shardMeta.forEach((s, i) => {
          dummy.position.set(
            s.pos.x + s.vel.x * st,
            s.pos.y + s.vel.y * st - 1.15 * st * st,
            s.pos.z + s.vel.z * st
          );
          dummy.rotation.set(s.rot.x + st * 4.2, s.rot.y + st * 3.1, s.rot.z + st * 2.6);
          const fade = Math.max(0.001, 1 - st * 0.55);
          dummy.scale.setScalar(s.scale * fade);
          dummy.updateMatrix();
          shardsRef.current!.setMatrixAt(i, dummy.matrix);
        });
        shardsRef.current.instanceMatrix.needsUpdate = true;
      }
    }

    // 4. Light tunnel travel
    if (tunnelRef.current) {
      tunnelRef.current.visible = t > 7.75;
      if (t > 7.75) {
        const tt = t - 7.75;
        tunnelRef.current.position.z = tt * 11;
        tunnelRef.current.rotation.z = tt * 0.35;
      }
    }

    if (t > 7.75) {
      camera.position.z = THREE.MathUtils.lerp(6.2, 2.2, THREE.MathUtils.clamp((t - 7.75) / 3.0, 0, 1));
    }

    if (t >= 11.4 && !finished.current) {
      finished.current = true;
      onComplete('WELCOME TO MY WORLD');
    }
  });

  const fallbackHand = (
    <mesh>
      <octahedronGeometry args={[0.9, 1]} />
      <meshStandardMaterial color="#e2e8f0" emissive="#5ce1e6" emissiveIntensity={0.35} roughness={0.25} metalness={0.6} />
    </mesh>
  );

  return (
    <group>
      <color attach="background" args={['#091022']} />
      <SafeHDRI file="/assets/textures/studio_small_09_1k.hdr" intensity={0.95} />
      <ambientLight intensity={0.42} color="#e0e7ff" />
      <pointLight position={[2.5, 3, 5]} intensity={2.8} color="#f0c674" />
      <pointLight position={[-3, -1.5, 4]} intensity={2.2} color="#6bc4ff" />

      {/* Void Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particleData.curr, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.16}
          map={particleTex}
          color="#fff4d6"
          transparent
          opacity={0.9}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      {/* Rigged WebXR Hand (MIT .glb) with graceful fallback */}
      <group ref={handGroup} scale={0.35}>
        <HandErrorBoundary fallback={fallbackHand}>
          <Suspense fallback={fallbackHand}>
            <RiggedWebXRHand remainingRef={remainingRef} />
          </Suspense>
        </HandErrorBoundary>
      </group>

      {/* HDRI-lit Glass Pane */}
      <mesh ref={glassRef} position={[0, 0, 1.4]} visible={false}>
        <planeGeometry args={[5.5, 4.2]} />
        <meshPhysicalMaterial
          color="#bae6fd"
          transparent
          opacity={0.26}
          roughness={0.06}
          metalness={0.18}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Pre-choreographed Glass Shards */}
      <instancedMesh ref={shardsRef} args={[undefined, undefined, shardMeta.length]} visible={false}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#cffafe" emissive="#5ce1e6" emissiveIntensity={0.75} transparent opacity={0.88} roughness={0.08} metalness={0.65} />
      </instancedMesh>

      {/* Light Tunnel Portal Rings */}
      <group ref={tunnelRef} visible={false}>
        {Array.from({ length: 14 }, (_, i) => (
          <mesh key={i} position={[0, 0, -i * 2.4]}>
            <torusGeometry args={[2.6 + (i % 3) * 0.25, 0.045, 8, 36]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#5ce1e6' : '#f5b963'} transparent opacity={0.75} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
