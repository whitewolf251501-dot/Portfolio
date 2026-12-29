import { useRef, useState } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { WorldLabel } from '../world/WorldLabels';
import * as THREE from 'three';
import { PRIMARY_AGENTS, type AgentId } from '../../content/agents';
import { useWorld, type ActivePrompt } from '../../state/worldStore';
import { createPointerTracker, isDragClick } from '../interaction/pointerGuard';
import type { CylinderObstacle } from '../player/collision';
import { SafeGLTFProp, SafeHDRI, SafePBRMaterial } from '../assets/AssetEnvironment';
import { VictorWolfAvatar } from '../assets/VictorWolfAvatar';
import { HumanVariantStandIn } from '../assets/HumanVariantStandIn';
import { TwilightBackdrop } from '../assets/TwilightBackdrop';
import { SanctumArchitecture } from '../assets/SanctumArchitecture';
import { ArchPortal } from '../assets/ArchPortal';
import { VolumetricBeam } from '../assets/VolumetricBeam';
import { AmbientParticles } from '../assets/AmbientParticles';
import { SanctumBannerRing } from '../assets/SanctumBanners';

const RETURN_POS = new THREE.Vector3(0, 0, 13.5);

export const AI_REALM_OBSTACLES: CylinderObstacle[] = [
  { x: 0, z: 0, r: 2.15 }, // Central intelligence monument
  ...PRIMARY_AGENTS.map((a) => ({ x: a.position[0], z: a.position[2], r: 2.2 })),
];

function ChamberArchitecture({ agentId, accent }: { agentId: AgentId; accent: string }) {
  switch (agentId) {
    case 'victor':
      // Command Sanctuary: warm amber obsidian dais + orbital compass ring + curved console + brass vases
      return (
        <group>
          <mesh position={[0, 2.8, -1.8]}>
            <torusGeometry args={[2.3, 0.08, 8, 40]} />
            <meshBasicMaterial color={accent} transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, 2.8, -1.8]} rotation={[0, Math.PI / 6, Math.PI / 3]}>
            <torusGeometry args={[2.8, 0.04, 8, 40]} />
            <meshBasicMaterial color="#fde68a" transparent opacity={0.45} />
          </mesh>
          {/* Curved command desk placed behind Victor so he stands in full unobstructed view */}
          <mesh position={[0, 0.62, -1.65]} rotation={[0, 0, 0]}>
            <boxGeometry args={[2.4, 0.85, 0.45]} />
            <meshStandardMaterial color="#1e1b18" metalness={0.6} roughness={0.3} emissive={accent} emissiveIntensity={0.08} />
          </mesh>
          <SafeGLTFProp url="/assets/props/brass_vase_01/brass_vase_01_1k.gltf" position={[-2.1, 0.15, -0.6]} scale={1.3} />
          <SafeGLTFProp url="/assets/props/brass_vase_01/brass_vase_01_1k.gltf" position={[2.1, 0.15, -0.6]} scale={1.3} />
          <pointLight position={[0, 4, 0]} intensity={2.2} color={accent} distance={10} />
        </group>
      );
    case 'yuvi':
      // Companion Realm: calm cyan glass pavilion + nature accent + soft floating halo
      return (
        <group>
          <mesh position={[0, 2.6, -1.6]}>
            <torusGeometry args={[2.1, 0.07, 8, 36]} />
            <meshBasicMaterial color={accent} transparent opacity={0.7} />
          </mesh>
          {/* Floating glass canopy */}
          <mesh position={[0, 4.4, 0]}>
            <cylinderGeometry args={[2.8, 3.1, 0.12, 24]} />
            <meshStandardMaterial color="#a5f3fc" transparent opacity={0.22} roughness={0.15} metalness={0.5} />
          </mesh>
          <SafeGLTFProp url="/assets/environments/potted_plant_02/potted_plant_02_1k.gltf" position={[-2.2, 0.1, 0.8]} scale={1.15} />
          <SafeGLTFProp url="/assets/environments/potted_plant_02/potted_plant_02_1k.gltf" position={[2.2, 0.1, 0.8]} scale={1.15} />
          <pointLight position={[0, 3.8, 0.5]} intensity={2.0} color={accent} distance={10} />
        </group>
      );
    case 'thalos':
      // Intelligence Citadel: stepped monolith towers + structured indigo analytics pillars
      return (
        <group>
          {[-2.2, -1.1, 1.1, 2.2].map((px, i) => (
            <mesh key={i} position={[px, 1.6 + (i % 2) * 0.9, -2.0]}>
              <boxGeometry args={[0.55, 3.2 + (i % 2) * 1.8, 0.55]} />
              <meshStandardMaterial color="#172554" metalness={0.7} roughness={0.25} emissive={accent} emissiveIntensity={0.16} />
            </mesh>
          ))}
          <mesh position={[0, 2.5, -1.9]}>
            <planeGeometry args={[4.8, 2.2]} />
            <meshBasicMaterial color={accent} transparent opacity={0.12} side={THREE.DoubleSide} />
          </mesh>
          <pointLight position={[0, 4.2, -0.5]} intensity={2.2} color={accent} distance={10} />
        </group>
      );
    case 'orion':
      // Financial Observatory: emerald astrolabe domes + orbital rings + synthetic preview console
      return (
        <group>
          <mesh position={[0, 2.9, -0.6]} rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[2.4, 0.05, 8, 48]} />
            <meshBasicMaterial color={accent} transparent opacity={0.65} />
          </mesh>
          <mesh position={[0, 2.9, -0.6]} rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
            <torusGeometry args={[2.9, 0.035, 8, 48]} />
            <meshBasicMaterial color="#bbf7d0" transparent opacity={0.45} />
          </mesh>
          {/* Observatory desk */}
          <mesh position={[0, 0.65, -1.45]}>
            <cylinderGeometry args={[1.5, 1.7, 0.9, 12]} />
            <meshStandardMaterial color="#0b1f1c" metalness={0.55} roughness={0.35} emissive={accent} emissiveIntensity={0.1} />
          </mesh>
          <pointLight position={[0, 4.2, 0]} intensity={2.1} color={accent} distance={10} />
        </group>
      );
  }
}

export function AIRealm() {
  const { camera } = useThree();
  const { setActivePrompt, openAgentDialogue, enterRealm, reducedMotion } = useWorld();
  const monumentRef = useRef<THREE.Mesh>(null);
  const lastPromptId = useRef<string | null>(null);
  const [nearAgent, setNearAgent] = useState<AgentId | null>(null);
  const lastNearRef = useRef<AgentId | null>(null);
  const pointerTracker = useRef(createPointerTracker());

  const onPointerDownGuard = (e: ThreeEvent<PointerEvent>) => {
    pointerTracker.current.downX = e.clientX;
    pointerTracker.current.downY = e.clientY;
  };
  const shouldIgnoreClick = (e: ThreeEvent<MouseEvent>) =>
    isDragClick(pointerTracker.current.downX, pointerTracker.current.downY, e.clientX, e.clientY);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (monumentRef.current && !reducedMotion) {
      monumentRef.current.rotation.y = t * 0.28;
      monumentRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
    }

    let best: { dist: number; prompt: ActivePrompt } | null = null;
    let closestAgent: AgentId | null = null;
    for (const a of PRIMARY_AGENTS) {
      const d = Math.hypot(camera.position.x - a.position[0], camera.position.z - a.position[2]);
      if (d < 5.0 && (!best || d < best.dist)) {
        closestAgent = a.id;
        best = {
          dist: d,
          prompt: {
            id: `agent-${a.id}`,
            label: `Talk to ${a.displayName} — E`,
            sublabel: `${a.environmentName} · ${a.serviceStatus}`,
            type: 'agent',
            targetId: a.id,
          },
        };
      }
    }

    const rd = Math.hypot(camera.position.x - RETURN_POS.x, camera.position.z - RETURN_POS.z);
    if (rd < 4.2 && (!best || rd < best.dist)) {
      closestAgent = null;
      best = {
        dist: rd,
        prompt: {
          id: 'return-hub',
          label: 'Return to Central Hub — E',
          type: 'return',
          targetId: 'hub',
        },
      };
    }

    if (closestAgent !== lastNearRef.current) {
      lastNearRef.current = closestAgent;
      setNearAgent(closestAgent);
    }

    const nextId = best?.prompt.id ?? null;
    if (nextId !== lastPromptId.current) {
      lastPromptId.current = nextId;
      setActivePrompt(best?.prompt ?? null);
    }
  });

  return (
    <group>
      <fog attach="fog" args={['#141b36', 18, 56]} />
      <TwilightBackdrop zenith="#070d1f" mid="#151f42" horizon="#3c3158" glow="#b69367" showIslands />
      <SafeHDRI file="/assets/textures/studio_small_09_1k.hdr" intensity={0.85} />
      <ambientLight intensity={0.5} color="#dbeafe" />
      <directionalLight position={[12, 22, 12]} intensity={1.25} color="#fde6bd" />
      <directionalLight position={[-12, 14, -10]} intensity={0.55} color="#7dd3fc" />
      <pointLight position={[0, 5.5, 0]} intensity={4.0} color="#6bc4ff" distance={28} />

      {/* Chamber Floor with Poly Haven CC0 stone_tiles_02 PBR */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[18.2, 19.4, 0.5, 56]} />
        <SafePBRMaterial
          diffUrl="/assets/textures/stone_tiles_02_diff_1k.jpg"
          normalUrl="/assets/textures/stone_tiles_02_nor_gl_1k.jpg"
          roughUrl="/assets/textures/stone_tiles_02_rough_1k.jpg"
          repeat={[7, 7]}
          color="#5c688a"
          metalness={0.35}
          fallbackColor="#111932"
        />
      </mesh>
      {/* Brass floor parapet rim */}
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[18.1, 0.16, 10, 64]} />
        <meshStandardMaterial color="#c99a4b" metalness={0.82} roughness={0.3} />
      </mesh>

      <SanctumArchitecture radius={17.4} columns={20} accent="#6bc4ff" />
      <SanctumBannerRing radius={16.6} count={4} height={3.05} baseColor="#18274d" trimColor="#7dd3fc" />

      {/* Multi-tier concentric gold & sapphire cathedral inlay rings */}
      {[3.0, 9.2, 15.0].map((r, i) => (
        <mesh key={r} position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r, r + 0.16, 64]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#f0c674' : '#6bc4ff'} transparent opacity={0.42} />
        </mesh>
      ))}

      {/* Overhead Multi-Tier Golden Astrolabe Cathedral Rings */}
      <mesh position={[0, 9.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[13.5, 0.22, 12, 64]} />
        <meshStandardMaterial color="#d9a959" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0, 9.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[9.2, 0.14, 10, 56]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#6bc4ff" emissiveIntensity={0.4} metalness={0.7} />
      </mesh>

      {/* Central Intelligence Crystal Spire & Beam */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.65, 0]}>
          <cylinderGeometry args={[1.4, 2.1, 1.3, 8]} />
          <meshStandardMaterial color="#1f2944" metalness={0.68} roughness={0.28} />
        </mesh>
        <mesh position={[0, 1.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.42, 0.08, 8, 32]} />
          <meshStandardMaterial color="#f0c674" metalness={0.88} roughness={0.25} />
        </mesh>
        <VolumetricBeam position={[0, 11, 0]} topRadius={0.24} bottomRadius={0.95} height={19} color="#6bc4ff" opacity={0.28} />
        <mesh ref={monumentRef} position={[0, 3.6, 0]}>
          <octahedronGeometry args={[1.35, 0]} />
          <meshStandardMaterial color="#e0f2fe" emissive="#6bc4ff" emissiveIntensity={0.6} metalness={0.85} roughness={0.16} />
        </mesh>
        <WorldLabel position={[0, 5.7, 0]}>
          <div className="pointer-events-none rounded-lg border border-amber-200/40 bg-[#0b1224]/88 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-100 whitespace-nowrap shadow-lg">
            ✦ THE AI REALM · 4 Distinct Systems
          </div>
        </WorldLabel>
      </group>

      {/* 4 Primary Agent Distinct Chambers + Animated CC0 Test Rig + Future Team Slots */}
      {PRIMARY_AGENTS.map((a) => {
        const isGreeting = nearAgent === a.id && !reducedMotion;
        const faceCenterAngle = Math.atan2(-a.position[0], -a.position[2]);
        return (
          <group
            key={a.id}
            position={a.position}
            rotation={[0, faceCenterAngle, 0]}
            onPointerDown={onPointerDownGuard}
            onClick={(e) => {
              if (shouldIgnoreClick(e)) return;
              openAgentDialogue(a.id);
            }}
          >
            {/* Distinct chamber floor pad */}
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[2.7, 3.0, 0.16, 28]} />
              <meshStandardMaterial color="#131c2e" metalness={0.55} roughness={0.38} emissive={a.accentColor} emissiveIntensity={0.07} />
            </mesh>

            {/* Unique architecture per system */}
            <ChamberArchitecture agentId={a.id} accent={a.accentColor} />

            {/* RULE: Victor is the ONLY wolf; Yuvi, Thalos & Orion are human Shlok variants */}
            {a.id === 'victor' ? (
              <VictorWolfAvatar greeting={isGreeting} scale={1.05} />
            ) : (
              <HumanVariantStandIn accentColor={a.accentColor} greeting={isGreeting} scale={1.02} />
            )}

            {/* Future 5-member team alcove markers (extensible; no cast invented) */}
            {a.teamRoster.slice(0, 5).map((slot, idx) => {
              const ang = (idx - 2) * 0.45 + Math.PI;
              return (
                <mesh key={slot.slotId} position={[Math.sin(ang) * 2.25, 0.22, Math.cos(ang) * 2.25]}>
                  <cylinderGeometry args={[0.16, 0.18, 0.12, 12]} />
                  <meshStandardMaterial color="#334155" roughness={0.7} />
                </mesh>
              );
            })}

            <WorldLabel position={[0, 3.25, 0]}>
              <div className="pointer-events-none flex flex-col items-center gap-0.5 rounded-lg border border-white/15 bg-slate-950/85 px-2.5 py-1 text-center">
                <span className="text-[11px] font-semibold text-white whitespace-nowrap">{a.displayName}</span>
                <span className="text-[9px] text-slate-300 whitespace-nowrap">{a.environmentName}</span>
                <span
                  className="mt-0.5 rounded px-1.5 py-0.2 text-[8px] font-semibold uppercase tracking-wide"
                  style={{ backgroundColor: `${a.accentColor}22`, color: a.accentColor }}
                >
                  {a.serviceStatus}
                </span>
              </div>
            </WorldLabel>
          </group>
        );
      })}

      {/* GPU-Animated Sapphire Intelligence Motes */}
      <AmbientParticles count={200} spreadX={34} spreadY={12} color="#9ad8ff" opacity={0.52} size={0.34} seedOffset={3} />

      {/* Ornate Return to Hub Portal */}
      <ArchPortal
        position={[RETURN_POS.x, 0, RETURN_POS.z]}
        rotation={[0, Math.PI, 0]}
        color="#f0c674"
        symbol="↺"
        label="Return to Hub"
        scale={0.78}
        onPointerDown={onPointerDownGuard}
        onClick={(e) => {
          if (shouldIgnoreClick(e)) return;
          enterRealm('hub');
        }}
      />
    </group>
  );
}
