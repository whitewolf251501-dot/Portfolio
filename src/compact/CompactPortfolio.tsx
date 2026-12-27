import { useState } from 'react';
import { Compass, ExternalLink, MessageSquare, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_CONTENT, type ProjectItem } from '../content/portfolio';
import { PRIMARY_AGENTS } from '../content/agents';
import { useWorld } from '../state/worldStore';
import { BrandMark } from '../components/BrandMark';

type FilterCategory = 'all' | ProjectItem['category'];

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All (10)' },
  { id: 'ai-system', label: 'AI Systems' },
  { id: 'web-app', label: 'Web Apps' },
  { id: 'tool', label: 'Tools' },
  { id: 'archive', label: 'Archive' },
];

export function CompactPortfolio() {
  const { setMode, openAgentDialogue, webglSupported } = useWorld();
  const [projectFilter, setProjectFilter] = useState<FilterCategory>('all');
  const filteredProjects =
    projectFilter === 'all'
      ? PORTFOLIO_CONTENT.projects
      : PORTFOLIO_CONTENT.projects.filter((p) => p.category === projectFilter);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a1020] text-slate-100">
      {/* Subtle twilight glow backdrop */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(217,164,102,0.12) 0%, rgba(107,196,255,0.06) 45%, rgba(10,16,32,0) 75%)',
        }}
      />

      {/* Sticky Editorial Nav */}
      <header className="sticky top-0 z-30 border-b border-amber-200/15 bg-[#0a1020]/88 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.18em] text-amber-50">
                {PORTFOLIO_CONTENT.owner.displayName}
              </p>
              <p className="text-[10px] tracking-[0.2em] text-amber-200/70 uppercase">
                Compact Portfolio Mode
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-5 text-xs text-slate-300 md:flex">
            <a href="#about" className="hover:text-amber-200">About</a>
            <a href="#ai-systems" className="hover:text-amber-200">AI Systems</a>
            <a href="#projects" className="hover:text-amber-200">Projects</a>
            <a href="#business" className="hover:text-amber-200">Business</a>
            <a href="#creative" className="hover:text-amber-200">Creative</a>
            <a href="#cv" className="hover:text-amber-200">CV</a>
            <a href="#contact" className="hover:text-amber-200">Contact</a>
          </nav>
          {webglSupported && (
            <button
              onClick={() => setMode('immersive')}
              className="gold-btn inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition"
            >
              <Compass className="h-3.5 w-3.5" />
              Enter 3D World
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-5 py-12">
        {/* Hero / About */}
        <section id="about" className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-300/90">
            {PORTFOLIO_CONTENT.owner.title}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {PORTFOLIO_CONTENT.owner.displayName}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300">
            {PORTFOLIO_CONTENT.owner.headline}
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {PORTFOLIO_CONTENT.owner.focusAreas.map((f) => (
              <span
                key={f}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
              >
                {f}
              </span>
            ))}
          </div>
        </section>

        {/* AI Systems */}
        <section id="ai-systems" className="space-y-5">
          <div>
            <h2 className="text-2xl font-semibold text-white">AI Systems</h2>
            <p className="mt-1 text-sm text-slate-400">
              Four primary systems. Public interactions are limited, safe, and clearly labelled.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {PRIMARY_AGENTS.map((a) => (
              <div
                key={a.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{a.displayName}</h3>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                      style={{ backgroundColor: `${a.accentColor}22`, color: a.accentColor }}
                    >
                      {a.serviceStatus}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{a.environmentName}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{a.roleSummary}</p>
                </div>
                <button
                  onClick={() => openAgentDialogue(a.id)}
                  className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/10"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-amber-300" />
                  Ask {a.displayName} (Public Demo)
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold text-white">Projects & Systems</h2>
              <p className="mt-1 text-sm text-slate-400">
                Verified repository status as of December 2026. Client projects note permission requirements.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setProjectFilter(opt.id)}
                  aria-pressed={projectFilter === opt.id}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    projectFilter === opt.id
                      ? 'border-amber-300/60 bg-amber-400/20 text-amber-100'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredProjects.map((p) => (
              <article
                key={p.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">{p.name}</h3>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-slate-300">
                    {p.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {p.permissionNote && (
                  <p className="mt-3 inline-flex items-center gap-1 text-[11px] text-amber-200/80">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    {p.permissionNote}
                  </p>
                )}
                {p.liveUrl && (
                  <div className="mt-3">
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-cyan-300 hover:underline"
                    >
                      Open live URL
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Skills — full parity across technical, AI, business & creative */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-lg font-semibold text-white">Technical Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {PORTFOLIO_CONTENT.skills.technical.map((s) => (
                <span key={s} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-lg font-semibold text-white">AI Engineering Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {PORTFOLIO_CONTENT.skills.aiSystems.map((s) => (
                <span key={s} className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-lg font-semibold text-white">Business Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {PORTFOLIO_CONTENT.skills.business.map((s) => (
                <span key={s} className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-lg font-semibold text-white">Creative Disciplines</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {PORTFOLIO_CONTENT.skills.creative.map((s) => (
                <span key={s} className="rounded-full bg-pink-400/10 px-3 py-1 text-xs text-pink-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Business District */}
        <section id="business" className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Business Capabilities</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CONTENT.businessCapabilities.map((b) => (
              <div key={b.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <h3 className="text-sm font-semibold text-emerald-300">{b.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{b.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Creative Realm */}
        <section id="creative" className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Creative Disciplines</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_CONTENT.creativeDisciplines.map((c) => (
              <div key={c.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <h3 className="text-sm font-semibold text-pink-300">{c.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CV / Archives */}
        <section id="cv" className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-semibold text-white">CV & Archives</h2>
          <p className="mt-2 text-sm text-slate-300">{PORTFOLIO_CONTENT.education.note}</p>
          <p className="mt-1 text-sm text-slate-300">{PORTFOLIO_CONTENT.experience.note}</p>
          <p className="mt-4 inline-flex rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-slate-300">
            Downloadable CV coming soon
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="space-y-4 border-t border-white/10 pt-8">
          <h2 className="text-2xl font-semibold text-white">Contact & Public Links</h2>
          <div className="flex flex-wrap gap-3">
            <a
              href={PORTFOLIO_CONTENT.contact.githubPersonal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
            >
              GitHub (Personal)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PORTFOLIO_CONTENT.contact.githubOrg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
            >
              GitHub (Yugantar Growth)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <p className="text-xs text-slate-400">
            Direct email and LinkedIn links will be published here once confirmed.
          </p>
        </section>
      </main>
    </div>
  );
}
