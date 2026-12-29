import { useMemo, useRef } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { DESTINATIONS } from '../../content/destinations';
import { useWorld, type ActivePrompt } from '../../state/worldStore';
import { createPointerTracker, isDragClick } from '../interaction/pointerGuard';
import type { CylinderObstacle } from '../player/collision';
import { SafeGLTFProp, SafeHDRI, SafePBRMaterial } from '../assets/AssetEnvironment';
import { VictorWolfAvatar } from '../assets/VictorWolfAvatar';
import { getSoftParticleTexture } from '../assets/softParticleTexture';
import { TwilightBackdrop } from '../assets/TwilightBackdrop';
import { SanctumArchitecture } from '../assets/SanctumArchitecture';
import { ArchPortal } from '../assets/ArchPortal';
import { MeshReflectorMaterial } from '@react-three/drei';
import { VolumetricBeam } from '../assets/VolumetricBeam';
import { WorldLabel } from '../world/WorldLabels';

const GATE_RADIUS = 16.5;
const VICTOR_POS = new THREE.Vector3(3.6, 0, 8.8);
const TOUR_STEP_DURATION_S = 14;

export const HUB_OBSTACLES: CylinderObstacle[] = [
  { x: 0, z: 0, r: 2.5 }, // Central astrolabe monument
  { x: VICTOR_POS.x, z: VICTOR_POS.z, r: 1.25 }, // Victor welcome dais
];

export const TOUR_WAYPOINTS = [
  { pos: new THREE.Vector3(0, 3.0, 15.8), look: new THREE.Vector3(0, 2.8, 0) }, // Hub overview
  { pos: new THREE.Vector3(Math.sin(0) * 11, 2.4, -Math.cos(0) * 11), look: new THREE.Vector3(0, 2.6, -16.5) }, // Origin
  { pos: new THREE.Vector3(Math.sin(DESTINATIONS[1].angleRad) * 11, 2.4, -Math.cos(DESTINATIONS[1].angleRad) * 11), look: new THREE.Vector3(Math.sin(DESTINATIONS[1].angleRad) * 16.5, 2.6, -Math.cos(DESTINATIONS[1].angleRad) * 16.5) }, // AI Realm
  { pos: new THREE.Vector3(Math.sin(DESTINATIONS[2].angleRad) * 11, 2.4, -Math.cos(DESTINATIONS[2].angleRad) * 11), look: new THREE.Vector3(Math.sin(DESTINATIONS[2].angleRad) * 16.5, 2.6, -Math.cos(DESTINATIONS[2].angleRad) * 16.5) }, // Workshop
  { pos: new THREE.Vector3(Math.sin(DESTINATIONS[6].angleRad) * 11, 2.4, -Math.cos(DESTINATIONS[6].angleRad) * 11), look: new THREE.Vector3(Math.sin(DESTINATIONS[6].angleRad) * 16.5, 2.6, -Math.cos(DESTINATIONS[6].angleRad) * 16.5) }, // Contact
];

export function CentralHub() {
  const { camera } = useThree();
  const {
    setActivePrompt,
    openGatewayPreview,
    openAgentDialogue,
    tourActive,
    tourPaused,
    tourStep,
    setTourStep,
    stopTour,
    quality,
    reducedMotion,
  } = useWorld();
  const landmarkRef = useRef<THREE.Group>(null);
  const victorRef = useRef<THREE.Group>(null);
  const lastPromptId = useRef<string | null>(null);
  const tourElapsed = useRef(0);
  const lastTourStep = useRef(-1);
  const pointerTracker = useRef(createPointerTracker());
  const particleTex = useMemo(() => getSoftParticleTexture(), []);

  const onPointerDownGuard = (e: ThreeEvent<PointerEvent>) => {
    pointerTracker.current.downX = e.clientX;
    pointerTracker.current.downY = e.clientY;
  };
  const shouldIgnoreClick = (e: ThreeEvent<MouseEvent>) =>
    isDragClick(pointerTracker.current.downX, pointerTracker.current.downY, e.clientX, e.clientY);

  const dustPositions = useMemo(() => {
    const count = quality === 'low' ? 120 : 280;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 48;
      arr[i * 3 + 1] = 0.6 + Math.random() * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 48;
    }
    return arr;
  }, [quality]);

  const gateways = useMemo(
    () =>
      DESTINATIONS.map((d) => ({
        ...d,
        x: Math.sin(d.angleRad) * GATE_RADIUS,
        z: -Math.cos(d.angleRad) * GATE_RADIUS,
      })),
    []
  );

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    if (landmarkRef.current && !reducedMotion) {
      landmarkRef.current.rotation.y = t * 0.2;
      landmarkRef.current.position.y = 4.6 + Math.sin(t * 0.85) * 0.24;
    }
    if (victorRef.current && !reducedMotion) {
      victorRef.current.lookAt(camera.position.x, 0, camera.position.z);
    }

    if (tourActive) {
      if (lastTourStep.current !== tourStep) {
        lastTourStep.current = tourStep;
        tourElapsed.current = 0;
      }
      const wp = TOUR_WAYPOINTS[Math.min(tourStep, TOUR_WAYPOINTS.length - 1)];
      if (!tourPaused) {
        camera.position.lerp(wp.pos, dt * 1.4);
        camera.lookAt(wp.look);
        tourElapsed.current += dt;
        if (tourElapsed.current >= TOUR_STEP_DURATION_S) {
          tourElapsed.current = 0;
          if (tourStep >= TOUR_WAYPOINTS.length - 1) stopTour();
          else setTourStep(tourStep + 1);
        }
      }
      return;
    }
    lastTourStep.current = -1;

    let best: { dist: number; prompt: ActivePrompt } | null = null;
    const vd = camera.position.distanceTo(VICTOR_POS);
    if (vd < 4.5) {
      best = {
        dist: vd,
        prompt: {
          id: 'agent-victor',
          label: 'Talk to Victor — E',
          sublabel: 'Welcome Guide (Demo)',
          type: 'agent',
          targetId: 'victor',
        },
      };
    }

    for (const g of gateways) {
      const gd = Math.hypot(camera.position.x - g.x, camera.position.z - g.z);
      if (gd < 5.2 && (!best || gd < best.dist)) {
        best = {
          dist: gd,
          prompt: {
            id: `gate-${g.id}`,
            label: `${g.symbol} ${g.name} — E`,
            sublabel: g.shortDesc,
            type: 'gateway',
            targetId: g.id,
          },
        };
      }
    }

    const nextId = best?.prompt.id ?? null;
    if (nextId !== lastPromptId.current) {
      lastPromptId.current = nextId;
      setActivePrompt(best?.prompt ?? null);
    }
  });

  return (
    <group>
      <fog attach="fog" args={['#1d223c', 22, 68]} />
      <TwilightBackdrop zenith="#0a1228" mid="#1c274d" horizon="#523f63" glow="#d9a466" showIslands />
      <SafeHDRI file="/assets/textures/kloppenheim_06_puresky_1k.hdr" intensity={0.85} />

      {/* Warm twilight key + cool celestial fill */}
      <ambientLight intensity={0.52} color="#dbeafe" />
      <directionalLight position={[18, 26, 12]} intensity={1.35} color="#fde6bd" />
      <directionalLight position={[-16, 14, -12]} intensity={0.55} color="#7dd3fc" />
      <pointLight position={[0, 6.2, 0]} intensity={4.2} color="#f0c674" distance={28} />
      <pointLight position={[0, 1.8, 0]} intensity={2.4} color="#6bc4ff" distance={16} />

      {/* Grand Circular Stone Plaza (Poly Haven CC0 1K PBR stone_tiles_02) */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[22.8, 24.4, 0.7, 64]} />
        <SafePBRMaterial
          diffUrl="/assets/textures/stone_tiles_02_diff_1k.jpg"
          normalUrl="/assets/textures/stone_tiles_02_nor_gl_1k.jpg"
          roughUrl="/assets/textures/stone_tiles_02_rough_1k.jpg"
          repeat={[9, 9]}
          color="#7c87a6"
          metalness={0.25}
          fallbackColor="#182036"
        />
      </mesh>
      {/* Outer brass parapet rim */}
      <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[22.7, 0.22, 10, 72]} />
        <meshStandardMaterial color="#b98a41" roughness={0.35} metalness={0.78} />
      </mesh>

      {/* Concentric Gold & Sapphire Plaza Inlay Rings */}
      {[3.4, 6.8, 12.2, 19.6].map((r, idx) => (
        <mesh key={r} position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r, r + (idx === 0 ? 0.26 : 0.14), 64]} />
          <meshBasicMaterial
            color={idx % 2 === 0 ? '#f0c674' : '#6bc4ff'}
            transparent
            opacity={idx === 0 ? 0.65 : 0.38}
          />
        </mesh>
      ))}

      {/* Bounded planar sanctuary reflector (high quality only; sleek dark marble fallback on medium/low) */}
      <mesh position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[6.75, 48]} />
        {quality === 'high' ? (
          <MeshReflectorMaterial
            mirror={0.38}
            blur={[220, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={0.75}
            color="#151f38"
            metalness={0.55}
            roughness={0.32}
          />
        ) : (
          <meshStandardMaterial color="#151f38" metalness={0.62} roughness={0.28} />
        )}
      </mesh>

      {/* Soft grounded contact-shadow ring beneath central monument */}
      <mesh position={[0, 0.028, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.35, 36]} />
        <meshBasicMaterial color="#050814" transparent opacity={0.42} depthWrite={false} />
      </mesh>

      <SanctumArchitecture radius={21.8} columns={28} inlayRadius={12} accent="#6bc4ff" />

      {/* Central Astrolabe Spire Monument */}
      <group position={[0, 0, 0]}>
        {/* Stepped octagonal pedestal */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[2.5, 2.95, 0.6, 16]} />
          <meshStandardMaterial color="#212a46" roughness={0.5} metalness={0.55} />
        </mesh>
        <mesh position={[0, 1.05, 0]}>
          <cylinderGeometry args={[1.45, 2.15, 1.1, 8]} />
          <meshStandardMaterial color="#293456" roughness={0.38} metalness={0.68} />
        </mesh>
        <mesh position={[0, 1.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.09, 8, 32]} />
          <meshStandardMaterial color="#f0c674" metalness={0.85} roughness={0.28} />
        </mesh>

        {/* Soft Fresnel-faded volumetric energy beams into the twilight sky */}
        <VolumetricBeam position={[0, 14.5, 0]} topRadius={0.35} bottomRadius={1.25} height={26} color="#6bc4ff" opacity={0.26} />
        <VolumetricBeam position={[0, 14.5, 0]} topRadius={0.14} bottomRadius={0.48} height={26} color="#fde7ad" opacity={0.34} />

        {/* Rotating golden-sapphire core & orbital rings (calibrated for subtle selective bloom) */}
        <group ref={landmarkRef} position={[0, 4.6, 0]}>
          <mesh>
            <octahedronGeometry args={[1.25, 0]} />
            <meshStandardMaterial
              color="#fff4d6"
              emissive="#6bc4ff"
              emissiveIntensity={1.25}
              toneMapped={false}
              roughness={0.16}
              metalness={0.88}
            />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[2.15, 0.065, 10, 48]} />
            <meshStandardMaterial color="#f0c674" emissive="#d9a959" emissiveIntensity={0.85} metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
            <torusGeometry args={[2.65, 0.045, 10, 48]} />
            <meshStandardMaterial color="#7dd3fc" emissive="#6bc4ff" emissiveIntensity={1.1} toneMapped={false} metalness={0.75} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* Victor Welcome Dais (off-center right to preserve grand unobstructed hero sightline) */}
      <group
        position={[VICTOR_POS.x, 0, VICTOR_POS.z]}
        rotation={[0, -0.55, 0]}
        onPointerDown={onPointerDownGuard}
        onClick={(e) => {
          if (shouldIgnoreClick(e)) return;
          openAgentDialogue('victor');
        }}
      >
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[1.15, 1.38, 0.2, 28]} />
          <meshStandardMaterial color="#212a46" metalness={0.55} roughness={0.38} />
        </mesh>
        <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.16, 0.045, 8, 32]} />
          <meshBasicMaterial color="#f0c674" />
        </mesh>
        <group ref={victorRef}>
          <VictorWolfAvatar greeting={false} scale={1.08} />
          <WorldLabel position={[0, 2.75, 0]}>
            <div className="pointer-events-none rounded-full border border-amber-200/45 bg-[#0b1224]/88 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-amber-100 whitespace-nowrap shadow">
              ✦ Victor · Velmora Commander
            </div>
          </WorldLabel>
        </group>
      </group>

      {/* Verified CC0 Environmental Accents */}
      <SafeGLTFProp url="/assets/environments/potted_plant_02/potted_plant_02_1k.gltf" position={[-5.2, 0, 10.6]} scale={1.35} />
      <SafeGLTFProp url="/assets/environments/potted_plant_02/potted_plant_02_1k.gltf" position={[5.8, 0, 10.4]} scale={1.35} />
      <SafeGLTFProp url="/assets/props/brass_vase_01/brass_vase_01_1k.gltf" position={[-2.6, 0, 6.4]} scale={1.65} />
      <SafeGLTFProp url="/assets/props/brass_vase_01/brass_vase_01_1k.gltf" position={[2.2, 0, 6.2]} scale={1.65} />

      {/* 7 Ornate Arched Gateways + Luminous Pathways + Lantern Beacons */}
      {gateways.map((g) => (
        <group key={g.id}>
          {/* Stone walkway */}
          <mesh position={[g.x * 0.5, 0.015, g.z * 0.5]} rotation={[0, -g.angleRad, 0]}>
            <boxGeometry args={[2.1, 0.03, 13.0]} />
            <meshStandardMaterial color="#1f2842" roughness={0.62} metalness={0.3} />
          </mesh>
          {/* Central gold inlay line */}
          <mesh position={[g.x * 0.5, 0.034, g.z * 0.5]} rotation={[0, -g.angleRad, 0]}>
            <boxGeometry args={[0.1, 0.012, 12.2]} />
            <meshBasicMaterial color={g.color} transparent opacity={0.65} />
          </mesh>

          <ArchPortal
            position={[g.x, 0, g.z]}
            rotation={[0, -g.angleRad, 0]}
            color={g.color}
            symbol={g.symbol}
            label={g.name}
            onPointerDown={onPointerDownGuard}
            onClick={(e) => {
              if (shouldIgnoreClick(e)) return;
              openGatewayPreview(g.id);
            }}
          />
        </group>
      ))}

      {/* Soft Floating Twilight Dust Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.22}
          map={particleTex}
          color="#fff1cf"
          transparent
          opacity={0.62}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
