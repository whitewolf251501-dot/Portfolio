import { Suspense, lazy, useEffect, useMemo } from 'react';
import { WorldProvider, useWorld } from './state/worldStore';
import { isWebGLAvailable } from './accessibility/webgl';
import { EntryScreen } from './components/EntryScreen';
import { HudOverlay } from './components/HudOverlay';
import { MapOverlay } from './components/MapOverlay';
import { PauseSettingsModal } from './components/PauseSettingsModal';
import { GatewayPreviewModal } from './components/GatewayPreviewModal';
import { AgentDialogueModal } from './components/AgentDialogueModal';
import { CompactPortfolio } from './compact/CompactPortfolio';

const WorldCanvas = lazy(() =>
  import('./experience/world/WorldCanvas').then((m) => ({ default: m.WorldCanvas }))
);

function AppShell() {
  const { mode } = useWorld();

  useEffect(() => {
    const lock = mode === 'immersive' || mode === 'cinematic';
    document.body.classList.toggle('immersive-lock', lock);
    return () => document.body.classList.remove('immersive-lock');
  }, [mode]);

  return (
    <>
      {mode === 'entry' && <EntryScreen />}
      {(mode === 'cinematic' || mode === 'immersive') && (
        <>
          <Suspense
            fallback={
              <div className="fixed inset-0 flex items-center justify-center bg-[#07090e] text-xs uppercase tracking-[0.3em] text-amber-200/80">
                Loading MY WORLD...
              </div>
            }
          >
            <WorldCanvas />
          </Suspense>
          <HudOverlay />
          <GatewayPreviewModal />
          <MapOverlay />
          <PauseSettingsModal />
        </>
      )}
      {mode === 'compact' && <CompactPortfolio />}
      {/* Shared Agent Dialogue modal works across both 3D and Compact modes */}
      <AgentDialogueModal />
    </>
  );
}

export default function App() {
  const webglSupported = useMemo(() => (typeof window !== 'undefined' ? isWebGLAvailable() : true), []);
  return (
    <WorldProvider webglSupported={webglSupported}>
      <AppShell />
    </WorldProvider>
  );
}
