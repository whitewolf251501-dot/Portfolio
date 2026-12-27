import { useState } from 'react';
import { Send, X, Sparkles, ShieldAlert } from 'lucide-react';
import { AGENT_MAP, buildGroundedDemoReply, type AgentId } from '../content/agents';
import { UNIVERSES } from '../content/universes';
import { useWorld } from '../state/worldStore';
import { AccessibleDialog } from './AccessibleDialog';

interface ChatMsg {
  role: 'agent' | 'visitor';
  text: string;
}

export function AgentDialogueModal() {
  const { activeAgent, openAgentDialogue, setMapOpen } = useWorld();
  const [input, setInput] = useState('');
  const [loadingByAgent, setLoadingByAgent] = useState<Partial<Record<AgentId, boolean>>>({});
  // Independent conversation thread per agent so messages NEVER bleed across Victor, Yuvi, Thalos, Orion
  const [threads, setThreads] = useState<Partial<Record<AgentId, ChatMsg[]>>>({});

  if (!activeAgent) return null;
  const agent = AGENT_MAP[activeAgent];
  const agentId = agent.id;
  const universe = UNIVERSES[agentId];
  const messages = threads[agentId] ?? [];
  const loading = !!loadingByAgent[agentId];

  const appendMessage = (targetId: AgentId, msg: ChatMsg) => {
    setThreads((prev) => ({
      ...prev,
      [targetId]: [...(prev[targetId] ?? []), msg],
    }));
  };

  const ask = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;
    appendMessage(agentId, { role: 'visitor', text: trimmed });
    setInput('');
    setLoadingByAgent((prev) => ({ ...prev, [agentId]: true }));

    try {
      const resp = await fetch(`/api/public/agents/${agentId}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });
      const contentType = resp.headers.get('content-type') || '';
      if (resp.ok && contentType.includes('application/json')) {
        const data = (await resp.json()) as { reply?: string };
        appendMessage(agentId, {
          role: 'agent',
          text: data.reply || buildGroundedDemoReply(agent, trimmed),
        });
      } else {
        appendMessage(agentId, {
          role: 'agent',
          text: buildGroundedDemoReply(agent, trimmed),
        });
      }
    } catch {
      // Offline fallback — always clearly grounded
      appendMessage(agentId, {
        role: 'agent',
        text: buildGroundedDemoReply(agent, trimmed),
      });
    } finally {
      setLoadingByAgent((prev) => ({ ...prev, [agentId]: false }));
    }
  };

  return (
    <AccessibleDialog
      titleId="agent-dialogue-title"
      onClose={() => openAgentDialogue(null)}
      backdropClassName="bg-black/55"
      className="glass-panel flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between border-b border-white/10 p-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 id="agent-dialogue-title" className="text-lg font-semibold text-white">
              {agent.displayName}
            </h2>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
              style={{ backgroundColor: `${agent.accentColor}22`, color: agent.accentColor }}
            >
              {agent.serviceStatus}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">{agent.environmentName}</p>
        </div>
        <button
          onClick={() => openAgentDialogue(null)}
          aria-label="Close dialogue"
          className="rounded-full p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 space-y-4 overflow-y-auto p-5 text-sm">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-slate-200">
          <p>{agent.roleSummary}</p>
          <p className="mt-2 text-[11px] text-amber-200/80">
            Universe: {universe.universeName} · Form: {universe.characterKind === 'wolf' ? 'Wolf Commander (Victor)' : 'Human Shlok Variant'}
          </p>
        </div>

        {/* Independent Universe Team Roster (never merged across systems) */}
        <div className="rounded-xl border border-amber-200/15 bg-white/[0.03] p-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-200/80">
            {universe.displayName} Team ({universe.team.length}) · Source: {universe.teamSource}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {universe.team.map((m) => (
              <span
                key={m.id}
                title={m.description}
                className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[10px] text-slate-200"
              >
                {m.proposedName ? `${m.proposedName} (${m.currentName} · Proposed)` : m.currentName} — {m.role}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-amber-300/20 bg-amber-400/5 p-3 text-xs text-amber-100/90">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <span>
            Public demonstration only: no access to private memory, owner tools, client records, or real Tradosphere data.
          </span>
        </div>

        {/* Suggested Prompts */}
        <div className="flex flex-wrap gap-2">
          {agent.suggestedQuestions.map((q) => (
            <button
              key={q}
              onClick={() => void ask(q)}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200 transition hover:border-amber-300/50 hover:bg-white/10"
            >
              <Sparkles className="h-3 w-3 text-amber-300" />
              {q}
            </button>
          ))}
        </div>

        {/* Conversation */}
        {messages.map((m, idx) => (
          <div
            key={`${agentId}-${idx}`}
            className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
              m.role === 'visitor'
                ? 'ml-auto max-w-[85%] bg-amber-400/20 text-amber-100'
                : 'mr-auto max-w-[92%] border border-white/10 bg-slate-900/80 text-slate-200'
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && <div className="text-xs text-slate-400">Responding...</div>}
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void ask(input);
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={240}
            aria-label={`Ask ${agent.displayName} a question`}
            placeholder={`Ask ${agent.displayName} about its role or limits...`}
            className="flex-1 rounded-full border border-white/15 bg-slate-900/80 px-4 py-2 text-xs text-white placeholder:text-slate-500 focus:border-amber-300/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center justify-center rounded-full bg-amber-400 px-4 py-2 text-slate-950 transition hover:bg-amber-300 disabled:opacity-40"
            aria-label="Send question"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400">
          <button
            onClick={() => {
              openAgentDialogue(null);
              setMapOpen(true);
            }}
            className="hover:text-white"
          >
            What can I explore next? →
          </button>
          <button onClick={() => openAgentDialogue(null)} className="hover:text-white">
            Close (Esc)
          </button>
        </div>
      </div>
    </AccessibleDialog>
  );
}
