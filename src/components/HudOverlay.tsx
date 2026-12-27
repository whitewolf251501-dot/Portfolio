import React, { useRef, useState } from 'react';
import { Compass, LayoutGrid, Map as MapIcon, Pause, Play, SkipForward, X } from 'lucide-react';
import { useWorld } from '../state/worldStore';
import { DESTINATION_MAP } from '../content/destinations';
import { useTouchDevice } from '../accessibility/useTouchDevice';
import { TOUR_WAYPOINTS } from '../experience/environments/CentralHub';
import { BrandMark } from './BrandMark';
import { OwnerWelcomeOverlay } from './OwnerWelcomeOverlay';

export function HudOverlay() {
  const {
    mode,
    currentRealm,
    activePrompt,
    welcomeBanner,
    tourActive,
    tourPaused,
    tourStep,
    pointerLocked,
    setTourStep,
    toggleTourPause,
    stopTour,
    startTour,
    setMode,
    setMapOpen,
    setPaused,
    triggerInteract,
    enterRealm,
    mobileInput,
    showWelcomeBanner,
  } = useWorld();

  const isTouch = useTouchDevice();
  const [joystickPos, setJoystickPos] = useState({ x: 0, y: 0 });
  const joyOrigin = useRef<{ x: number; y: number } | null>(null);
  const swipeLast = useRef<{ x: number; y: number } | null>(null);

  if (mode === 'cinematic') {
    return (
      <>
        <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 opacity-90">
              <BrandMark className="h-6 w-6" />
              <span className="font-display text-xs font-semibold tracking-[0.26em] text-amber-100">
                MY WORLD
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setMode('immersive');
                  showWelcomeBanner('WELCOME TO MY WORLD');
                  setTimeout(() => showWelcomeBanner(null), 3200);
                }}
                className="pointer-events-auto glass-panel inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-amber-50 hover:bg-white/15"
              >
                <SkipForward className="h-3.5 w-3.5 text-amber-300" />
                Skip Intro
              </button>
              <button
                onClick={() => setMode('compact')}
                className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-sky-300/35 bg-[#0b1224]/80 px-4 py-2 text-xs font-medium text-sky-100 backdrop-blur hover:bg-sky-400/20"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                2D Portfolio
              </button>
            </div>
          </div>
        </div>
        <OwnerWelcomeOverlay
          onExplore3D={() => {
            setMode('immersive');
            showWelcomeBanner('WELCOME TO MY WORLD');
            setTimeout(() => showWelcomeBanner(null), 3000);
          }}
          onExplore2D={() => setMode('compact')}
          onGuidedTour={() => {
            setMode('immersive');
            startTour();
          }}
        />
      </>
    );
  }

  if (mode !== 'immersive') return null;

  const locationName =
    currentRealm === 'hub' ? 'Central Hub' : DESTINATION_MAP[currentRealm].name;
  const maxTourIndex = TOUR_WAYPOINTS.length - 1;

  const handleJoyStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    joyOrigin.current = { x: t.clientX, y: t.clientY };
  };
  const handleJoyMove = (e: React.TouchEvent) => {
    if (!joyOrigin.current) return;
    const t = e.touches[0];
    const dx = Math.max(-36, Math.min(36, t.clientX - joyOrigin.current.x));
    const dy = Math.max(-36, Math.min(36, t.clientY - joyOrigin.current.y));
    setJoystickPos({ x: dx, y: dy });
    mobileInput.current.moveX = dx / 36;
    mobileInput.current.moveY = -dy / 36;
  };
  const handleJoyEnd = () => {
    joyOrigin.current = null;
    setJoystickPos({ x: 0, y: 0 });
    mobileInput.current.moveX = 0;
    mobileInput.current.moveY = 0;
  };

  const handleSwipeStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    swipeLast.current = { x: t.clientX, y: t.clientY };
  };
  const handleSwipeMove = (e: React.TouchEvent) => {
    if (!swipeLast.current) return;
    const t = e.touches[0];
    mobileInput.current.lookDX += t.clientX - swipeLast.current.x;
    mobileInput.current.lookDY += t.clientY - swipeLast.current.y;
    swipeLast.current = { x: t.clientX, y: t.clientY };
  };
  const handleSwipeEnd = () => {
    swipeLast.current = null;
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4">
      {/* Top Editorial HUD Bar */}
      <div className="flex items-start justify-between gap-2">
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <div className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-amber-50">
            <BrandMark className="h-4 w-4" />
            <Compass className="h-3.5 w-3.5 text-amber-300 hidden sm:inline" />
            <span>{locationName}</span>
          </div>
          {currentRealm !== 'hub' && (
            <button
              onClick={() => enterRealm('hub')}
              className="glass-panel rounded-full px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-white/10"
            >
              ↺ Central Hub
            </button>
          )}
          <button
            onClick={() => setMapOpen(true)}
            className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-white/10"
          >
            <MapIcon className="h-3.5 w-3.5 text-amber-200" />
            Map (M)
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={() => setMode('compact')}
            className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-sky-100 hover:bg-sky-400/20"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-sky-300" />
            <span className="hidden sm:inline">Quick Portfolio (2D)</span>
            <span className="sm:hidden">2D</span>
          </button>
          <button
            onClick={() => setPaused(true)}
            aria-label="Pause and settings"
            className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-amber-50 hover:bg-white/10"
          >
            <Pause className="h-3.5 w-3.5 text-amber-200" />
            <span className="hidden sm:inline">Menu (Esc)</span>
          </button>
        </div>
      </div>

      {/* Welcome Title Banner */}
      {welcomeBanner && (
        <div className="pointer-events-none mx-auto rounded-full border border-amber-200/45 bg-[#0b1224]/82 px-7 py-2.5 shadow-2xl backdrop-blur">
          <span className="font-display text-sm font-semibold tracking-[0.28em] text-amber-100 sm:text-base">
            {welcomeBanner}
          </span>
        </div>
      )}

      {/* Guided Tour Controls */}
      {tourActive && (
        <div className="pointer-events-auto mx-auto glass-panel flex flex-wrap items-center justify-center gap-2 rounded-full px-4 py-2 text-xs text-white">
          <span className="font-medium text-amber-200">
            Guided Tour ({tourStep + 1}/{TOUR_WAYPOINTS.length}){tourPaused ? ' · Paused' : ''}
          </span>
          <button
            onClick={() => setTourStep(Math.max(0, tourStep - 1))}
            disabled={tourStep === 0}
            className="rounded-full bg-white/10 px-2.5 py-1 hover:bg-white/20 disabled:opacity-40"
          >
            Prev
          </button>
          <button
            onClick={toggleTourPause}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 hover:bg-white/20"
          >
            {tourPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {tourPaused ? 'Resume' : 'Pause'}
          </button>
          <button
            onClick={() => {
              if (tourStep >= maxTourIndex) stopTour();
              else setTourStep(tourStep + 1);
            }}
            className="rounded-full bg-white/10 px-2.5 py-1 hover:bg-white/20"
          >
            {tourStep >= maxTourIndex ? 'Finish' : 'Next'}
          </button>
          <button
            onClick={stopTour}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 hover:bg-white/20"
          >
            <X className="h-3 w-3" />
            Skip / Exit
          </button>
        </div>
      )}

      {/* Bottom Contextual Prompt + Minimalist Keycap Bar */}
      <div className="relative flex flex-col items-center gap-2 pb-1">
        {activePrompt && !tourActive && (
          <button
            onClick={triggerInteract}
            className="pointer-events-auto glass-panel flex flex-col items-center rounded-2xl px-6 py-2.5 text-center transition hover:bg-white/10"
          >
            <span className="text-sm font-semibold text-amber-50">{activePrompt.label}</span>
            {activePrompt.sublabel && (
              <span className="mt-0.5 text-[11px] text-slate-300">{activePrompt.sublabel}</span>
            )}
          </button>
        )}

        {!isTouch && (
          <div className="glass-card-subtle flex flex-wrap items-center justify-center gap-3 rounded-full px-4 py-1.5 text-[11px] text-slate-200/90">
            {pointerLocked ? (
              <span>Pointer locked · Move mouse to look · <span className="keycap">Esc</span> unlock</span>
            ) : (
              <>
                <span className="inline-flex items-center gap-1"><span className="keycap">W</span><span className="keycap">A</span><span className="keycap">S</span><span className="keycap">D</span> Move</span>
                <span className="inline-flex items-center gap-1"><span className="keycap">E</span> Interact</span>
                <span className="inline-flex items-center gap-1"><span className="keycap">Shift</span> Run</span>
                <span className="inline-flex items-center gap-1"><span className="keycap">Space</span> Jump</span>
                <span className="inline-flex items-center gap-1"><span className="keycap">M</span> Map</span>
                <span className="inline-flex items-center gap-1"><span className="keycap">L</span> Lock Look</span>
              </>
            )}
          </div>
        )}

        {isTouch && (
          <div className="pointer-events-auto flex w-full items-end justify-between px-1">
            <div
              onTouchStart={handleJoyStart}
              onTouchMove={handleJoyMove}
              onTouchEnd={handleJoyEnd}
              onTouchCancel={handleJoyEnd}
              aria-label="Movement joystick"
              className="relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-amber-200/35 bg-[#0b1224]/65 backdrop-blur"
            >
              <div
                className="h-10 w-10 rounded-full bg-amber-300/80 shadow"
                style={{ transform: `translate(${joystickPos.x}px, ${joystickPos.y}px)` }}
              />
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="flex gap-2">
                <button
                  onTouchStart={() => {
                    mobileInput.current.jump = true;
                  }}
                  className="glass-panel rounded-full px-3.5 py-2 text-xs font-medium text-amber-50"
                >
                  Jump
                </button>
                <button
                  onTouchStart={() => {
                    mobileInput.current.run = true;
                  }}
                  onTouchEnd={() => {
                    mobileInput.current.run = false;
                  }}
                  onTouchCancel={() => {
                    mobileInput.current.run = false;
                  }}
                  className="glass-panel rounded-full px-3.5 py-2 text-xs font-medium text-amber-50"
                >
                  Run
                </button>
              </div>
              <div
                onTouchStart={handleSwipeStart}
                onTouchMove={handleSwipeMove}
                onTouchEnd={handleSwipeEnd}
                onTouchCancel={handleSwipeEnd}
                aria-label="Camera look swipe area"
                className="flex h-16 w-28 touch-none items-center justify-center rounded-2xl border border-amber-200/25 bg-[#0b1224]/55 text-[10px] text-slate-200 backdrop-blur"
              >
                Swipe to look
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
