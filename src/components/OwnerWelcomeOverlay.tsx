import { Compass, LayoutGrid, Play } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface OwnerWelcomeOverlayProps {
  onExplore3D: () => void;
  onExplore2D: () => void;
  onGuidedTour: () => void;
}

export function OwnerWelcomeOverlay({
  onExplore3D,
  onExplore2D,
  onGuidedTour,
}: OwnerWelcomeOverlayProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
      <div className="pointer-events-auto glass-panel w-full max-w-2xl rounded-2xl p-5 text-center shadow-2xl">
        <div className="mb-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-200/90">
          <BrandMark className="h-4 w-4" />
          Shlok Pandya · Welcome
        </div>
        <p className="font-display text-lg font-medium leading-snug text-amber-50 sm:text-xl">
          “Hey, welcome to my world. I&apos;m Shlok. This is where I&apos;ve brought my ideas, projects and AI teams together. What would you like to explore?”
        </p>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
          <button
            onClick={onExplore3D}
            className="gold-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition"
          >
            <Compass className="h-3.5 w-3.5" />
            Explore in 3D
          </button>
          <button
            onClick={onExplore2D}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-sky-300/35 bg-sky-400/10 px-5 py-2.5 text-xs font-medium text-sky-100 transition hover:bg-sky-400/20"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Explore in 2D
          </button>
          <button
            onClick={onGuidedTour}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-200/30 bg-white/5 px-5 py-2.5 text-xs font-medium text-amber-50 transition hover:bg-white/10"
          >
            <Play className="h-3.5 w-3.5 text-amber-300" />
            Guided Tour
          </button>
        </div>
      </div>
    </div>
  );
}
