import { LayoutGrid, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { useWorld, type QualityTier } from '../state/worldStore';
import { AccessibleDialog } from './AccessibleDialog';

export function PauseSettingsModal() {
  const {
    paused,
    setPaused,
    setMode,
    startTour,
    reducedMotion,
    setReducedMotion,
    muted,
    toggleMute,
    volume,
    setVolume,
    sensitivity,
    setSensitivity,
    invertLook,
    setInvertLook,
    quality,
    setQuality,
  } = useWorld();

  if (!paused) return null;

  return (
    <AccessibleDialog
      titleId="pause-settings-title"
      onClose={() => setPaused(false)}
      backdropClassName="bg-black/65"
      className="glass-panel w-full max-w-md rounded-2xl p-6 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <h2 id="pause-settings-title" className="text-lg font-semibold text-white">
          Paused & Settings
        </h2>
        <button
          onClick={() => setPaused(false)}
          aria-label="Resume"
          className="rounded-full p-1.5 text-slate-300 hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <button
          onClick={() => setPaused(false)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
        >
          <Play className="h-4 w-4" />
          Resume Exploring
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={startTour}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white hover:bg-white/10"
          >
            Guided Tour
          </button>
          <button
            onClick={() => setMode('cinematic')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Intro
          </button>
        </div>
        <button
          onClick={() => setMode('compact')}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200 hover:bg-cyan-400/20"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          Open Compact Portfolio (2D)
        </button>
      </div>

      <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-xs text-slate-200">
        <div className="flex items-center justify-between">
          <span>Audio</span>
          <button
            onClick={toggleMute}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 hover:bg-white/10"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            {muted ? 'Muted' : 'On'}
          </button>
        </div>

        <label className="flex items-center justify-between gap-3">
          <span>Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-36 accent-amber-400"
          />
        </label>

        <label className="flex items-center justify-between gap-3">
          <span>Look Sensitivity</span>
          <input
            type="range"
            min={0.4}
            max={2}
            step={0.1}
            value={sensitivity}
            onChange={(e) => setSensitivity(Number(e.target.value))}
            className="w-36 accent-amber-400"
          />
        </label>

        <div className="flex items-center justify-between">
          <span>Invert Look</span>
          <button
            onClick={() => setInvertLook(!invertLook)}
            className="rounded-full border border-white/15 px-3 py-1 hover:bg-white/10"
          >
            {invertLook ? 'Yes' : 'No'}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span>Reduced Motion</span>
          <button
            onClick={() => setReducedMotion(!reducedMotion)}
            className="rounded-full border border-white/15 px-3 py-1 hover:bg-white/10"
          >
            {reducedMotion ? 'On' : 'Off'}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span>Graphics Quality</span>
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value as QualityTier)}
            className="rounded-lg border border-white/15 bg-slate-900 px-2.5 py-1 text-xs text-white"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low (Mobile)</option>
          </select>
        </div>
      </div>
    </AccessibleDialog>
  );
}
