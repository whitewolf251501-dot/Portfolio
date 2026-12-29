import { useEffect } from 'react';
import { ArrowRight, Compass, LayoutGrid, Volume2, VolumeX } from 'lucide-react';
import { useWorld } from '../state/worldStore';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { DESTINATIONS } from '../content/destinations';
import { BrandMark } from './BrandMark';

export function EntryScreen() {
  const { setMode, enterRealm, reducedMotion, setReducedMotion, muted, toggleMute, showWelcomeBanner } =
    useWorld();

  // Silently warm core 3D HDRIs and floor PBR maps into browser cache while visitor reads EntryScreen
  useEffect(() => {
    const urls = [
      '/assets/textures/kloppenheim_06_puresky_1k.hdr',
      '/assets/textures/studio_small_09_1k.hdr',
      '/assets/textures/stone_tiles_02_diff_1k.jpg',
      '/assets/textures/stone_tiles_02_nor_gl_1k.jpg',
      '/assets/textures/stone_tiles_02_rough_1k.jpg',
    ];
    const timer = window.setTimeout(() => {
      urls.forEach((u) => {
        void fetch(u, { cache: 'force-cache' }).catch(() => {});
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const handleEnter = () => setMode('cinematic');
  const handleSkip = () => {
    setMode('immersive');
    showWelcomeBanner('WELCOME TO MY WORLD');
    setTimeout(() => showWelcomeBanner(null), 3200);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0a1020] text-slate-100">
      {/* Layered Twilight Horizon Atmospheric Backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 55% at 50% 62%, rgba(217,164,102,0.22) 0%, rgba(107,196,255,0.10) 38%, rgba(26,35,70,0.45) 68%, rgba(8,14,30,1) 100%)',
        }}
      />
      {/* Subtle architectural horizon silhouette */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-25"
        style={{
          background:
            'radial-gradient(circle at 20% 100%, #f0c674 0%, transparent 28%), radial-gradient(circle at 80% 100%, #6bc4ff 0%, transparent 30%), linear-gradient(0deg, #070b17 0%, transparent 100%)',
        }}
      />

      {/* Top Editorial Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <BrandMark className="h-8 w-8" />
          <div className="leading-tight">
            <p className="font-display text-sm font-semibold tracking-[0.22em] text-amber-100">
              MY WORLD
            </p>
            <p className="text-[10px] tracking-[0.26em] text-amber-200/70 uppercase">
              {PORTFOLIO_CONTENT.owner.displayName}
            </p>
          </div>
        </div>
        <p className="hidden text-[11px] font-medium tracking-[0.38em] text-amber-100/65 uppercase md:block">
          Explore · Discover · Experience
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setReducedMotion(!reducedMotion)}
            className="glass-card-subtle rounded-full px-3 py-1.5 text-[11px] text-slate-200 transition hover:border-amber-200/40 hover:text-white"
          >
            Motion: {reducedMotion ? 'Reduced' : 'Full'}
          </button>
          <button
            onClick={toggleMute}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="glass-card-subtle inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-slate-200 transition hover:border-amber-200/40 hover:text-white"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
          </button>
        </div>
      </header>

      {/* Hero Center */}
      <main className="relative z-10 mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center px-6 py-8 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-[#111933]/65 px-4 py-1 text-[11px] font-medium tracking-[0.28em] text-amber-200/90 uppercase backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          Interactive 3D Portfolio
        </div>
        <h1 className="font-display text-4xl font-semibold text-balance text-amber-50 drop-shadow-[0_4px_28px_rgba(240,198,116,0.22)] sm:text-6xl md:text-7xl">
          WELCOME TO MY WORLD
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200/85 sm:text-base">
          {PORTFOLIO_CONTENT.owner.headline} Explore seven distinct realms in first person, meet four AI system environments, or switch to the fast compact portfolio anytime.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={handleEnter}
            className="gold-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide transition sm:w-auto"
          >
            <Compass className="h-4 w-4" />
            Enter the World
          </button>
          <button
            onClick={handleSkip}
            className="glass-card-subtle inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-amber-50 transition hover:border-amber-200/45 hover:bg-white/10 sm:w-auto"
          >
            Skip Intro
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => setMode('compact')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-300/35 bg-sky-400/10 px-6 py-3.5 text-sm font-medium text-sky-100 backdrop-blur transition hover:bg-sky-400/20 sm:w-auto"
          >
            <LayoutGrid className="h-4 w-4" />
            Compact Portfolio (2D)
          </button>
        </div>

        {/* Direct Realm Quick-Jump Strip */}
        <div className="mt-10 flex w-full max-w-3xl flex-wrap justify-center gap-2">
          {DESTINATIONS.map((d) => (
            <button
              key={d.id}
              onClick={() => enterRealm(d.id)}
              className="glass-card-subtle group flex w-[calc(50%-0.25rem)] flex-col items-start rounded-xl px-3.5 py-2.5 text-left sm:w-44 transition hover:border-amber-200/45 hover:bg-white/10"
            >
              <span className="text-xs font-semibold text-amber-50 group-hover:text-amber-200">
                <span style={{ color: d.color }} className="mr-1.5">
                  {d.symbol}
                </span>
                {d.name}
              </span>
              <span className="mt-0.5 line-clamp-1 text-[10px] text-slate-400">{d.shortDesc}</span>
            </button>
          ))}
        </div>
      </main>

      {/* Bottom Controls Legend Bar */}
      <footer className="relative z-10 border-t border-amber-200/15 bg-[#070c18]/75 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3 text-[11px] text-slate-300/85">
          <div className="hidden flex-wrap items-center gap-3 md:flex">
            <span className="inline-flex items-center gap-1"><span className="keycap">W</span><span className="keycap">A</span><span className="keycap">S</span><span className="keycap">D</span> Move</span>
            <span className="inline-flex items-center gap-1"><span className="keycap">E</span> Interact</span>
            <span className="inline-flex items-center gap-1"><span className="keycap">Space</span> Jump</span>
            <span className="inline-flex items-center gap-1"><span className="keycap">Shift</span> Run</span>
            <span className="inline-flex items-center gap-1"><span className="keycap">M</span> Map</span>
            <span className="inline-flex items-center gap-1"><span className="keycap">Esc</span> Menu</span>
          </div>
          <p className="font-display text-xs italic tracking-wider text-amber-200/75">
            “Every world begins with an idea.”
          </p>
        </div>
      </footer>
    </div>
  );
}
