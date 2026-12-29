import React, { useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';
import { FirstPersonController } from '../player/FirstPersonController';
import { OpeningCinematic } from '../cinematic/OpeningCinematic';
import { CentralHub, HUB_OBSTACLES } from '../environments/CentralHub';
import { AIRealm, AI_REALM_OBSTACLES } from '../environments/AIRealm';
import { OtherRealmScene, getRealmObstacles } from '../environments/OtherRealms';
import { AdaptiveFpsGovernor } from './AdaptiveFpsGovernor';
import { PostFX } from './PostFX';
import { WorldLabelOverlay, WorldLabelProjector, WorldLabelProvider } from './WorldLabels';
import { soundEngine } from '../audio/soundEngine';

declare global {
  interface Window {
    __myworldDebug?: {
      getStats: () => {
        drawCalls: number;
        triangles: number;
        geometries: number;
        textures: number;
        programs: number;
      };
    };
  }
}

function RenderStatsBridge() {
  const { gl } = useThree();
  useEffect(() => {
    window.__myworldDebug = {
      getStats: () => ({
        drawCalls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        geometries: gl.info.memory.geometries,
        textures: gl.info.memory.textures,
        programs: gl.info.programs?.length ?? 0,
      }),
    };
    return () => {
      delete window.__myworldDebug;
    };
  }, [gl]);
  return null;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; onFallback: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onFallback: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // Graceful recovery to compact portfolio mode
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#07090e] p-6 text-center">
          <h2 className="text-xl font-semibold text-white">3D view paused</h2>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            WebGL encountered an issue on this device. You can switch straight to the full Compact Portfolio with identical content.
          </p>
          <button
            onClick={this.props.onFallback}
            className="mt-5 rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
          >
            Open Compact Portfolio (2D)
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function WorldCanvas() {
  const { mode, currentRealm, quality, muted, setMode, showWelcomeBanner } = useWorld();
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (mode === 'immersive' && !muted) {
      soundEngine.setAmbientRealm(currentRealm);
    } else {
      soundEngine.stopAmbient();
    }
    return () => {
      soundEngine.stopAmbient();
    };
  }, [mode, currentRealm, muted]);

  const dpr: [number, number] =
    quality === 'high' ? [1, 2] : quality === 'medium' ? [1, 1.5] : [0.8, 1];

  const handleCinematicComplete = (label?: string) => {
    setMode('immersive');
    if (label) {
      showWelcomeBanner(label);
      setTimeout(() => showWelcomeBanner(null), 4200);
    }
  };

  if (contextLost) {
    return (
      <div className="fixed inset-0 flex h-full w-full flex-col items-center justify-center bg-[#07090e] p-6 text-center">
        <h2 className="text-xl font-semibold text-white">Graphics context interrupted</h2>
        <p className="mt-2 max-w-md text-sm text-slate-300">
          Your device temporarily paused WebGL rendering. You can retry the 3D view or switch directly to the Compact Portfolio.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setContextLost(false)}
            className="rounded-full border border-amber-200/40 bg-white/5 px-5 py-2 text-sm font-medium text-amber-100 hover:bg-white/10"
          >
            Retry 3D View
          </button>
          <button
            onClick={() => setMode('compact')}
            className="rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
          >
            Open Compact Portfolio (2D)
          </button>
        </div>
      </div>
    );
  }

  return (
    <CanvasErrorBoundary onFallback={() => setMode('compact')}>
      <WorldLabelProvider>
        <div className="fixed inset-0 h-full w-full">
          <Canvas
            dpr={dpr}
            camera={{ fov: 60, near: 0.1, far: 120, position: [0, 1.75, 13.5] }}
            gl={{
              antialias: quality !== 'low',
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              canvas.addEventListener(
                'webglcontextlost',
                (e) => {
                  e.preventDefault();
                  setContextLost(true);
                },
                false
              );
              canvas.addEventListener(
                'webglcontextrestored',
                () => {
                  setContextLost(false);
                },
                false
              );
            }}
          >
            <AdaptiveFpsGovernor />
            <RenderStatsBridge />
            <WorldLabelProjector />
            {mode === 'cinematic' ? (
              <OpeningCinematic onComplete={handleCinematicComplete} />
            ) : (
              <>
                <FirstPersonController
                  radius={currentRealm === 'hub' ? 21 : currentRealm === 'ai-realm' ? 15.5 : 13.5}
                  obstacles={
                    currentRealm === 'hub'
                      ? HUB_OBSTACLES
                      : currentRealm === 'ai-realm'
                      ? AI_REALM_OBSTACLES
                      : getRealmObstacles(currentRealm)
                  }
                  spawn={currentRealm === 'hub' ? [0, 1.75, 13.5] : [0, 1.75, 9]}
                />
                {currentRealm === 'hub' && <CentralHub />}
                {currentRealm === 'ai-realm' && <AIRealm />}
                {currentRealm !== 'hub' && currentRealm !== 'ai-realm' && (
                  <OtherRealmScene realm={currentRealm} />
                )}
              </>
            )}
            <PostFX />
          </Canvas>
        </div>
        <WorldLabelOverlay />
      </WorldLabelProvider>
    </CanvasErrorBoundary>
  );
}
