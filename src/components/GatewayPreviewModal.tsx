import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { DESTINATION_MAP } from '../content/destinations';
import { useWorld } from '../state/worldStore';
import { AccessibleDialog } from './AccessibleDialog';

export function GatewayPreviewModal() {
  const { previewGateway, openGatewayPreview, enterRealm, activeExhibit, openExhibit } = useWorld();

  if (previewGateway) {
    const dest = DESTINATION_MAP[previewGateway];
    return (
      <AccessibleDialog
        titleId="gateway-preview-title"
        onClose={() => openGatewayPreview(null)}
        backdropClassName="bg-black/55"
        className="glass-panel w-full max-w-md rounded-2xl p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xl" style={{ color: dest.color }}>
              {dest.symbol}
            </span>
            <h2 id="gateway-preview-title" className="mt-1 text-xl font-semibold text-white">
              {dest.name}
            </h2>
          </div>
          <button
            onClick={() => openGatewayPreview(null)}
            className="rounded-full p-1.5 text-slate-300 hover:bg-white/10"
            aria-label="Cancel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-3 text-sm text-slate-300">{dest.shortDesc}</p>
        <p className="mt-2 text-xs text-slate-400">{dest.purpose}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={() => openGatewayPreview(null)}
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            onClick={() => enterRealm(dest.id)}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300"
          >
            Enter {dest.name}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </AccessibleDialog>
    );
  }

  if (activeExhibit) {
    return (
      <AccessibleDialog
        titleId="exhibit-modal-title"
        onClose={() => openExhibit(null)}
        backdropClassName="bg-black/55"
        className="glass-panel w-full max-w-lg rounded-2xl p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 id="exhibit-modal-title" className="text-lg font-semibold text-white">
              {activeExhibit.title}
            </h2>
            {activeExhibit.subtitle && (
              <p className="mt-0.5 text-xs text-amber-300/90">{activeExhibit.subtitle}</p>
            )}
          </div>
          <button
            onClick={() => openExhibit(null)}
            className="rounded-full p-1.5 text-slate-300 hover:bg-white/10"
            aria-label="Close exhibit"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-200">
          {activeExhibit.body}
        </p>
        {activeExhibit.links && activeExhibit.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {activeExhibit.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium text-cyan-200 hover:bg-cyan-400/20"
              >
                {l.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => openExhibit(null)}
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
          >
            Close (Esc)
          </button>
        </div>
      </AccessibleDialog>
    );
  }

  return null;
}
