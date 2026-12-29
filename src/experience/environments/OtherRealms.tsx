import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { WorldLabel } from '../world/WorldLabels';
import * as THREE from 'three';
import { DESTINATION_MAP, type RealmId } from '../../content/destinations';
import { PORTFOLIO_CONTENT } from '../../content/portfolio';
import { useWorld, type ActivePrompt } from '../../state/worldStore';
import { createPointerTracker, isDragClick } from '../interaction/pointerGuard';
import type { CylinderObstacle } from '../player/collision';
import { SafeGLTFProp, SafeHDRI, SafePBRMaterial } from '../assets/AssetEnvironment';
import { TwilightBackdrop } from '../assets/TwilightBackdrop';
import { SanctumArchitecture } from '../assets/SanctumArchitecture';
import { ArchPortal } from '../assets/ArchPortal';
import { AmbientParticles } from '../assets/AmbientParticles';
import { VolumetricBeam } from '../assets/VolumetricBeam';

interface ExhibitNode {
  id: string;
  title: string;
  subtitle?: string;
  body: string;
  pos: [number, number, number];
  links?: { label: string; url: string }[];
}

const RETURN_POS = new THREE.Vector3(0, 0, 11);

const REALM_MOOD: Record<
  Exclude<RealmId, 'hub' | 'ai-realm'>,
  { bg: string; fog: string; zenith: string; mid: string; horizon: string; glow: string; floorColor: string; hdri: string; hdriIntensity: number }
> = {
  origin: {
    bg: '#1c1514',
    fog: '#261d1c',
    zenith: '#0c1022',
    mid: '#281f38',
    horizon: '#6b4739',
    glow: '#e8b36c',
    floorColor: '#a68c72',
    hdri: '/assets/textures/kloppenheim_06_puresky_1k.hdr',
    hdriIntensity: 0.78,
  },
  workshop: {
    bg: '#0c142a',
    fog: '#141e3c',
    zenith: '#070d20',
    mid: '#15254e',
    horizon: '#334d7a',
    glow: '#7bb5f0',
    floorColor: '#667596',
    hdri: '/assets/textures/studio_small_09_1k.hdr',
    hdriIntensity: 0.78,
  },
  'business-district': {
    bg: '#0c1b1e',
    fog: '#15282c',
    zenith: '#071422',
    mid: '#163240',
    horizon: '#4e524a',
    glow: '#e0b06e',
    floorColor: '#56736c',
    hdri: '/assets/textures/kloppenheim_06_puresky_1k.hdr',
    hdriIntensity: 0.72,
  },
  'creative-realm': {
    bg: '#1b1026',
    fog: '#261636',
    zenith: '#0b0a20',
    mid: '#2d1c4d',
    horizon: '#6e3b68',
    glow: '#e698d4',
    floorColor: '#6a4b73',
    hdri: '/assets/textures/studio_small_09_1k.hdr',
    hdriIntensity: 0.75,
  },
  archives: {
    bg: '#111622',
    fog: '#1a2132',
    zenith: '#090e1c',
    mid: '#1c243b',
    horizon: '#4a4550',
    glow: '#d9b57e',
    floorColor: '#727b8f',
    hdri: '/assets/textures/studio_small_09_1k.hdr',
    hdriIntensity: 0.65,
  },
  contact: {
    bg: '#1b1118',
    fog: '#281924',
    zenith: '#0b1024',
    mid: '#292242',
    horizon: '#754750',
    glow: '#f0b880',
    floorColor: '#7c5d63',
    hdri: '/assets/textures/kloppenheim_06_puresky_1k.hdr',
    hdriIntensity: 0.85,
  },
};

function getExhibitsForRealm(realm: Exclude<RealmId, 'hub' | 'ai-realm'>): ExhibitNode[] {
  switch (realm) {
    case 'origin':
      return [
        {
          id: 'origin-identity',
          title: PORTFOLIO_CONTENT.owner.displayName,
          subtitle: PORTFOLIO_CONTENT.owner.title,
          body: PORTFOLIO_CONTENT.owner.headline,
          pos: [-5.5, 0, -3],
        },
        {
          id: 'origin-focus',
          title: 'Focus Areas',
          body: PORTFOLIO_CONTENT.owner.focusAreas.map((f) => `• ${f}`).join('\n'),
          pos: [0, 0, -6.5],
        },
        {
          id: 'origin-skills',
          title: 'Core Skills',
          body: `Technical: ${PORTFOLIO_CONTENT.skills.technical.join(', ')}\n\nAI Systems: ${PORTFOLIO_CONTENT.skills.aiSystems.join(', ')}`,
          pos: [5.5, 0, -3],
        },
      ];
    case 'workshop':
      // Show ALL 10 verified projects across two wide staggered arcs (zero entrance-angle label overlap)
      return PORTFOLIO_CONTENT.projects.map((p, idx) => {
        const isOuter = idx >= 5;
        const rowIdx = isOuter ? idx - 5 : idx;
        const a = isOuter ? -1.18 + rowIdx * 0.59 : -0.96 + rowIdx * 0.48;
        const r = isOuter ? 11.8 : 6.2;
        return {
          id: `proj-${p.id}`,
          title: p.name,
          subtitle: `${p.status} · Verified ${p.verifiedDate}`,
          body: `${p.summary}\n\nStack: ${p.stack.join(', ')}${p.permissionNote ? `\n\nNote: ${p.permissionNote}` : ''}`,
          pos: [Math.sin(a) * r, 0, -Math.cos(a) * r],
          links: p.liveUrl ? [{ label: 'Visit Live App', url: p.liveUrl }] : undefined,
        };
      });
    case 'business-district':
      return PORTFOLIO_CONTENT.businessCapabilities.map((c, idx) => {
        const a = -1.0 + idx * 0.5;
        return {
          id: `biz-${c.id}`,
          title: c.title,
          subtitle: 'Business Capability',
          body: c.description,
          pos: [Math.sin(a) * 7.5, 0, -Math.cos(a) * 6.5],
        };
      });
    case 'creative-realm':
      return PORTFOLIO_CONTENT.creativeDisciplines.map((c, idx) => {
        const a = -0.9 + idx * 0.6;
        return {
          id: `creative-${c.id}`,
          title: c.title,
          subtitle: 'Creative Discipline',
          body: c.description,
          pos: [Math.sin(a) * 7, 0, -Math.cos(a) * 6.5],
        };
      });
    case 'archives':
      return [
        {
          id: 'arch-cv',
          title: 'Curriculum Vitae (CV)',
          subtitle: 'Coming Soon',
          body: 'A downloadable PDF version of the CV will be available here once published.',
          pos: [-4.5, 0, -4.5],
        },
        {
          id: 'arch-edu',
          title: 'Education',
          subtitle: 'Profile',
          body: PORTFOLIO_CONTENT.education.note,
          pos: [0, 0, -6.5],
        },
        {
          id: 'arch-exp',
          title: 'Experience & Milestones',
          subtitle: 'Timeline',
          body: PORTFOLIO_CONTENT.experience.note,
          pos: [4.5, 0, -4.5],
        },
      ];
    case 'contact':
      return [
        {
          id: 'contact-github',
          title: 'GitHub Profiles',
          subtitle: 'Verified Public Remotes',
          body: 'Explore open repositories and engineering tracks.',
          pos: [-4, 0, -4.5],
          links: [
            { label: 'Personal GitHub', url: PORTFOLIO_CONTENT.contact.githubPersonal },
            { label: 'Org GitHub', url: PORTFOLIO_CONTENT.contact.githubOrg },
          ],
        },
        {
          id: 'contact-direct',
          title: 'Email, LinkedIn & CV',
          subtitle: 'Coming Soon',
          body: 'Direct email, LinkedIn URL, and downloadable CV links will be published here once confirmed.',
          pos: [4, 0, -4.5],
        },
      ];
  }
}

function RealmArchitecture({ realm, accent }: { realm: Exclude<RealmId, 'hub' | 'ai-realm'>; accent: string }) {
  switch (realm) {
    case 'origin':
      // Golden memory colonnade + nature & sculpture
      return (
        <group>
          {[-7, -3.5, 3.5, 7].map((x, i) => (
            <mesh key={i} position={[x, 3.2, -9.2]}>
              <cylinderGeometry args={[0.42, 0.52, 6.4, 14]} />
              <meshStandardMaterial color="#2c241d" roughness={0.65} metalness={0.25} />
            </mesh>
          ))}
          <mesh position={[0, 6.5, -9.2]}>
            <boxGeometry args={[15.5, 0.7, 1.4]} />
            <meshStandardMaterial color="#3b2f24" roughness={0.6} metalness={0.3} />
          </mesh>
          {/* Distinct Origin landmark: Gilded memory sun-arch */}
          <mesh position={[0, 6.85, -9.2]}>
            <torusGeometry args={[6.4, 0.22, 10, 48, Math.PI]} />
            <meshStandardMaterial color="#f0c674" emissive="#e8b36c" emissiveIntensity={0.65} metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 9.2, -9.2]}>
            <sphereGeometry args={[0.72, 20, 20]} />
            <meshStandardMaterial color="#fde6bd" emissive="#e8b36c" emissiveIntensity={1.15} toneMapped={false} roughness={0.18} />
          </mesh>
          <SafeGLTFProp url="/assets/props/marble_bust_01/marble_bust_01_1k.gltf" position={[0, 0, -3.2]} scale={2.1} />
          <SafeGLTFProp url="/assets/props/brass_vase_01/brass_vase_01_1k.gltf" position={[-3.2, 0, 2.5]} scale={1.5} />
          <SafeGLTFProp url="/assets/props/brass_vase_01/brass_vase_01_1k.gltf" position={[3.2, 0, 2.5]} scale={1.5} />
          <SafeGLTFProp url="/assets/environments/potted_plant_02/potted_plant_02_1k.gltf" position={[-8, 0, 3]} scale={1.3} />
          <SafeGLTFProp url="/assets/environments/potted_plant_02/potted_plant_02_1k.gltf" position={[8, 0, 3]} scale={1.3} />
        </group>
      );
    case 'workshop':
      // Overhead steel gantry arches framing the 10-project exhibition hall
      return (
        <group>
          {[-8, -4, 0, 4, 8].map((z, i) => (
            <group key={i} position={[0, 0, z - 2]}>
              <mesh position={[-12, 3.8, 0]}>
                <boxGeometry args={[0.45, 7.6, 0.45]} />
                <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.3} />
              </mesh>
              <mesh position={[12, 3.8, 0]}>
                <boxGeometry args={[0.45, 7.6, 0.45]} />
                <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.3} />
              </mesh>
              <mesh position={[0, 7.5, 0]}>
                <boxGeometry args={[24.4, 0.4, 0.4]} />
                <meshStandardMaterial color="#1e293b" emissive={accent} emissiveIntensity={0.14} metalness={0.7} />
              </mesh>
            </group>
          ))}
          {/* Distinct Workshop landmark: Overhead holographic blueprint rings */}
          <mesh position={[0, 7.4, -4]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[5.8, 0.1, 10, 56]} />
            <meshStandardMaterial color="#7dd3fc" emissive={accent} emissiveIntensity={1.05} toneMapped={false} metalness={0.75} />
          </mesh>
          <mesh position={[0, 8.2, -4]} rotation={[Math.PI / 2.6, 0.25, 0]}>
            <torusGeometry args={[3.8, 0.07, 8, 48]} />
            <meshStandardMaterial color="#e0f2fe" emissive="#6bc4ff" emissiveIntensity={0.9} metalness={0.7} />
          </mesh>
        </group>
      );
    case 'business-district':
      // Stepped glass/slate skyline towers around atrium
      return (
        <group>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const r = 17.5;
            const h = 7 + (i % 4) * 3.8;
            return (
              <mesh key={i} position={[Math.sin(a) * r, h / 2 - 2, Math.cos(a) * r]}>
                <boxGeometry args={[2.6, h, 2.6]} />
                <meshStandardMaterial color="#0f2924" metalness={0.65} roughness={0.3} emissive={accent} emissiveIntensity={0.07} />
              </mesh>
            );
          })}
          <SafeGLTFProp url="/assets/environments/potted_plant_02/potted_plant_02_1k.gltf" position={[-6, 0, 2]} scale={1.25} />
          <SafeGLTFProp url="/assets/environments/potted_plant_02/potted_plant_02_1k.gltf" position={[6, 0, 2]} scale={1.25} />
          <SafeGLTFProp url="/assets/props/brass_vase_01/brass_vase_01_1k.gltf" position={[0, 0, -2.5]} scale={1.8} />
        </group>
      );
    case 'creative-realm':
      // Performance stage, dark wooden planks runway, lighting truss & spotlights
      return (
        <group>
          {/* Runway (Poly Haven CC0 1K PBR dark_wooden_planks) */}
          <mesh position={[0, 0.04, -1.5]}>
            <boxGeometry args={[2.8, 0.08, 12.5]} />
            <SafePBRMaterial
              diffUrl="/assets/textures/dark_wooden_planks_diff_1k.jpg"
              normalUrl="/assets/textures/dark_wooden_planks_nor_gl_1k.jpg"
              roughUrl="/assets/textures/dark_wooden_planks_rough_1k.jpg"
              repeat={[1, 4]}
              color="#d8b4fe"
              metalness={0.18}
              fallbackColor="#1e1b2e"
            />
          </mesh>
          {/* Back stage arch */}
          <mesh position={[0, 3.6, -8.5]}>
            <torusGeometry args={[5.5, 0.22, 10, 48, Math.PI]} />
            <meshBasicMaterial color={accent} transparent opacity={0.65} />
          </mesh>
          {/* Overhead truss bar */}
          <mesh position={[0, 6.4, -2]}>
            <boxGeometry args={[12, 0.22, 0.22]} />
            <meshStandardMaterial color="#1f2937" metalness={0.8} roughness={0.25} />
          </mesh>
          <spotLight position={[-4, 6.2, -1]} angle={0.45} penumbra={0.6} intensity={16} color="#e698d4" distance={18} />
          <spotLight position={[4, 6.2, -1]} angle={0.45} penumbra={0.6} intensity={16} color="#c084fc" distance={18} />
          <SafeGLTFProp url="/assets/props/marble_bust_01/marble_bust_01_1k.gltf" position={[0, 0.08, -7.2]} scale={1.9} />
        </group>
      );
    case 'archives':
      // Quiet vaulted hall with tall record columns & central bust
      return (
        <group>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const r = 11.5;
            return (
              <mesh key={i} position={[Math.sin(a) * r, 4.2, Math.cos(a) * r]}>
                <boxGeometry args={[0.85, 8.4, 0.85]} />
                <meshStandardMaterial color="#1e2430" roughness={0.55} metalness={0.45} />
              </mesh>
            );
          })}
          <mesh position={[0, 8.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[11.5, 0.35, 10, 48]} />
            <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
          </mesh>
          {/* Distinct Archives landmark: Vaulted rotunda golden dome ribs */}
          {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((rot, idx) => (
            <mesh key={idx} position={[0, 8.4, 0]} rotation={[0, rot, 0]}>
              <torusGeometry args={[11.5, 0.14, 8, 48, Math.PI]} />
              <meshStandardMaterial color="#d9a959" emissive="#d9b57e" emissiveIntensity={0.28} metalness={0.82} roughness={0.28} />
            </mesh>
          ))}
          <SafeGLTFProp url="/assets/props/marble_bust_01/marble_bust_01_1k.gltf" position={[0, 0, -3.2]} scale={2.2} />
        </group>
      );
    case 'contact':
      // Horizon beacon spire & radiant rings
      return (
        <group>
          <mesh position={[0, 5.2, -8.5]}>
            <cylinderGeometry args={[0.14, 0.55, 10.4, 16]} />
            <meshStandardMaterial color="#451a24" emissive={accent} emissiveIntensity={0.45} metalness={0.6} roughness={0.25} />
          </mesh>
          {/* Distinct Contact landmark: Soft Fresnel volumetric horizon beacon shaft */}
          <VolumetricBeam position={[0, 12, -8.5]} topRadius={0.22} bottomRadius={0.95} height={22} color={accent} opacity={0.34} />
          {[2.2, 4.4, 6.6].map((h, i) => (
            <mesh key={i} position={[0, h, -8.5]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.1 + i * 0.45, 0.05, 8, 36]} />
              <meshBasicMaterial color={accent} transparent opacity={0.6 - i * 0.12} />
            </mesh>
          ))}
          <pointLight position={[0, 6.5, -8.5]} intensity={3.2} color={accent} distance={18} />
        </group>
      );
  }
}

export function getRealmObstacles(realm: Exclude<RealmId, 'hub' | 'ai-realm'>): CylinderObstacle[] {
  const exhibits = getExhibitsForRealm(realm);
  return [
    { x: 0, z: -1, r: 1.05 }, // Realm landmark
    ...exhibits.map((ex) => ({ x: ex.pos[0], z: ex.pos[2], r: 0.95 })),
  ];
}

export function OtherRealmScene({ realm }: { realm: Exclude<RealmId, 'hub' | 'ai-realm'> }) {
  const { camera } = useThree();
  const { setActivePrompt, openExhibit, enterRealm } = useWorld();
  const lastPromptId = useRef<string | null>(null);
  const pointerTracker = useRef(createPointerTracker());
  const meta = DESTINATION_MAP[realm];
  const mood = REALM_MOOD[realm];
  const exhibits = useMemo(() => getExhibitsForRealm(realm), [realm]);

  const onPointerDownGuard = (e: ThreeEvent<PointerEvent>) => {
    pointerTracker.current.downX = e.clientX;
    pointerTracker.current.downY = e.clientY;
  };
  const shouldIgnoreClick = (e: ThreeEvent<MouseEvent>) =>
    isDragClick(pointerTracker.current.downX, pointerTracker.current.downY, e.clientX, e.clientY);

  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = exhibits.find((x) => x.id === id);
      if (found) openExhibit(found);
    };
    window.addEventListener('myworld:exhibit', handler);
    return () => window.removeEventListener('myworld:exhibit', handler);
  }, [exhibits, openExhibit]);

  useFrame(() => {
    let best: { dist: number; prompt: ActivePrompt } | null = null;
    for (const ex of exhibits) {
      const d = Math.hypot(camera.position.x - ex.pos[0], camera.position.z - ex.pos[2]);
      if (d < 4.0 && (!best || d < best.dist)) {
        best = {
          dist: d,
          prompt: {
            id: `ex-${ex.id}`,
            label: `Inspect ${ex.title} — E`,
            sublabel: ex.subtitle,
            type: 'exhibit',
            targetId: ex.id,
          },
        };
      }
    }

    const rd = Math.hypot(camera.position.x - RETURN_POS.x, camera.position.z - RETURN_POS.z);
    if (rd < 4.2 && (!best || rd < best.dist)) {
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

    const nextId = best?.prompt.id ?? null;
    if (nextId !== lastPromptId.current) {
      lastPromptId.current = nextId;
      setActivePrompt(best?.prompt ?? null);
    }
  });

  return (
    <group>
      <fog attach="fog" args={[mood.fog, 16, 52]} />
      <TwilightBackdrop
        zenith={mood.zenith}
        mid={mood.mid}
        horizon={mood.horizon}
        glow={mood.glow}
        showIslands
      />
      <SafeHDRI file={mood.hdri} intensity={mood.hdriIntensity} />
      <ambientLight intensity={0.52} color="#f1f5f9" />
      <directionalLight position={[12, 20, 14]} intensity={1.2} color="#fde6bd" />
      <pointLight position={[0, 4.8, -2]} intensity={3.2} color={meta.color} distance={26} />

      {/* Floor (Poly Haven CC0 1K PBR stone_tiles_02 tinted per realm mood) */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[15, 16.4, 0.5, 48]} />
        <SafePBRMaterial
          diffUrl="/assets/textures/stone_tiles_02_diff_1k.jpg"
          normalUrl="/assets/textures/stone_tiles_02_nor_gl_1k.jpg"
          roughUrl="/assets/textures/stone_tiles_02_rough_1k.jpg"
          repeat={[6, 6]}
          color={mood.floorColor}
          metalness={0.25}
          fallbackColor="#182036"
        />
      </mesh>
      {/* Brass floor perimeter ring */}
      <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[14.9, 0.14, 10, 56]} />
        <meshStandardMaterial color="#c99a4b" metalness={0.82} roughness={0.32} />
      </mesh>

      <SanctumArchitecture radius={14.5} accent={meta.color} />

      {/* Realm-specific architecture & verified props */}
      <RealmArchitecture realm={realm} accent={meta.color} />

      {/* Realm Title Landmark (elevated above exhibits & sculptures so zero labels overlap) */}
      <mesh position={[0, 4.4, -1.5]}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial color="#e2e8f0" emissive={meta.color} emissiveIntensity={0.45} metalness={0.7} roughness={0.25} />
      </mesh>
      <WorldLabel position={[0, 5.45, -1.5]}>
        <div
          className="pointer-events-none rounded-lg border bg-slate-950/85 px-3 py-1 text-xs font-semibold tracking-wider whitespace-nowrap"
          style={{ borderColor: `${meta.color}66`, color: meta.color }}
        >
          {meta.symbol} {meta.name}
        </div>
      </WorldLabel>

      {/* Exhibit Pedestals with brass collars & glowing glass display frames */}
      {exhibits.map((ex) => (
        <group
          key={ex.id}
          position={ex.pos}
          onPointerDown={onPointerDownGuard}
          onClick={(e) => {
            if (shouldIgnoreClick(e)) return;
            openExhibit(ex);
          }}
        >
          <mesh position={[0, 0.62, 0]}>
            <boxGeometry args={[1.38, 1.24, 1.38]} />
            <meshStandardMaterial color="#1f2842" metalness={0.55} roughness={0.38} />
          </mesh>
          <mesh position={[0, 1.26, 0]}>
            <boxGeometry args={[1.48, 0.08, 1.48]} />
            <meshStandardMaterial color="#d9a959" metalness={0.85} roughness={0.28} />
          </mesh>
          {/* Refined beveled champagne-gold glass exhibit display frame */}
          <mesh position={[0, 1.72, 0]}>
            <boxGeometry args={[1.18, 0.74, 0.06]} />
            <meshStandardMaterial color="#d9a959" metalness={0.86} roughness={0.24} />
          </mesh>
          <mesh position={[0, 1.72, 0.036]}>
            <boxGeometry args={[1.08, 0.64, 0.02]} />
            <meshStandardMaterial color="#0b1328" emissive={meta.color} emissiveIntensity={0.62} metalness={0.78} roughness={0.16} />
          </mesh>
          <mesh position={[0, 1.44, 0.049]}>
            <boxGeometry args={[0.92, 0.04, 0.01]} />
            <meshBasicMaterial color="#f0c674" />
          </mesh>
          <WorldLabel position={[0, Math.hypot(ex.pos[0], ex.pos[2]) > 10 ? 3.5 : 2.5, 0]}>
            <div className="pointer-events-none rounded-lg border border-amber-200/25 bg-[#0b1224]/88 px-2.5 py-0.5 text-[10px] font-medium text-amber-50 whitespace-nowrap shadow">
              {ex.title}
            </div>
          </WorldLabel>
        </group>
      ))}

      {/* Themed GPU-Animated Realm Particles (gentle twilight rain accent in contact) */}
      <AmbientParticles
        count={realm === 'contact' ? 220 : 160}
        spreadX={32}
        spreadY={12}
        color={meta.color}
        opacity={realm === 'contact' ? 0.42 : 0.5}
        size={realm === 'contact' ? 0.42 : 0.34}
        mode={realm === 'contact' ? 'rain' : 'motes'}
        seedOffset={meta.name.length}
      />

      {/* Ornate Return to Hub Portal */}
      <ArchPortal
        position={[RETURN_POS.x, 0, RETURN_POS.z]}
        rotation={[0, Math.PI, 0]}
        color="#f0c674"
        symbol="↺"
        label="Return to Hub"
        scale={0.76}
        onPointerDown={onPointerDownGuard}
        onClick={(e) => {
          if (shouldIgnoreClick(e)) return;
          enterRealm('hub');
        }}
      />
    </group>
  );
}
