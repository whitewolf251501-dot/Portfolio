import { Check, Compass, LayoutGrid, X } from 'lucide-react';
import { DESTINATIONS } from '../content/destinations';
import { useWorld } from '../state/worldStore';
import { AccessibleDialog } from './AccessibleDialog';

export function MapOverlay() {
  const { mapOpen, setMapOpen, currentRealm, visitedRealms, enterRealm, setMode } = useWorld();
  if (!mapOpen) return null;

  return (
    <AccessibleDialog
      titleId="world-map-title"
      onClose={() => setMapOpen(false)}
      className="glass-panel w-full max-w-2xl rounded-2xl p-6 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-amber-300" />
          <h2 id="world-map-title" className="text-lg font-semibold text-white">
            World Map & Fast Travel
          </h2>
        </div>
        <button
          onClick={() => setMapOpen(false)}
          className="rounded-full p-1.5 text-slate-300 hover:bg-white/10"
          aria-label="Close map"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {/* Central Hub card */}
        <button
          onClick={() => enterRealm('hub')}
          className={`flex items-start justify-between rounded-xl border p-3.5 text-left transition sm:col-span-2 ${
            currentRealm === 'hub'
              ? 'border-amber-300/60 bg-amber-400/15'
              : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
          }`}
        >
          <div>
            <p className="text-sm font-semibold text-white">Central Hub (Home Base)</p>
            <p className="mt-0.5 text-xs text-slate-300">Arrival platform, Victor welcome guide & all 7 gateways.</p>
          </div>
          {currentRealm === 'hub' && (
            <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
              Here
            </span>
          )}
        </button>

        {DESTINATIONS.map((d) => {
          const visited = visitedRealms.includes(d.id);
          const active = currentRealm === d.id;
          return (
            <button
              key={d.id}
              onClick={() => enterRealm(d.id)}
              className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                active
                  ? 'border-cyan-300/60 bg-cyan-400/10'
                  : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">
                  <span style={{ color: d.color }}>{d.symbol}</span> {d.name}
                </span>
                {active ? (
                  <span className="rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-200">
                    Here
                  </span>
                ) : visited ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" aria-label="Visited" />
                ) : null}
              </div>
              <p className="mt-1.5 text-xs text-slate-400">{d.shortDesc}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
        <button
          onClick={() => setMode('compact')}
          className="inline-flex items-center gap-1.5 text-cyan-200 hover:text-cyan-100"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          Switch to Compact Portfolio (2D)
        </button>
        <button onClick={() => setMapOpen(false)} className="text-slate-300 hover:text-white">
          Close (Esc)
        </button>
      </div>
    </AccessibleDialog>
  );
}
