import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import type { RealmId } from '../content/destinations';
import type { AgentId } from '../content/agents';
import { soundEngine } from '../experience/audio/soundEngine';

export type ExperienceMode = 'entry' | 'cinematic' | 'immersive' | 'compact';
export type QualityTier = 'high' | 'medium' | 'low';

export interface ActivePrompt {
  id: string;
  label: string;
  sublabel?: string;
  type: 'gateway' | 'agent' | 'exhibit' | 'return';
  targetId: string;
}

export interface WorldState {
  mode: ExperienceMode;
  currentRealm: RealmId;
  visitedRealms: RealmId[];
  activePrompt: ActivePrompt | null;
  previewGateway: Exclude<RealmId, 'hub'> | null;
  activeAgent: AgentId | null;
  activeExhibit: { title: string; subtitle?: string; body: string; links?: { label: string; url: string }[] } | null;
  mapOpen: boolean;
  paused: boolean;
  tourActive: boolean;
  tourPaused: boolean;
  tourStep: number;
  pointerLocked: boolean;
  reducedMotion: boolean;
  muted: boolean;
  volume: number;
  sensitivity: number;
  invertLook: boolean;
  quality: QualityTier;
  welcomeBanner: string | null;
  webglSupported: boolean;
  mobileInput: React.MutableRefObject<{ moveX: number; moveY: number; lookDX: number; lookDY: number; run: boolean; jump: boolean }>;
  setMode: (mode: ExperienceMode) => void;
  enterRealm: (realm: RealmId) => void;
  setActivePrompt: (p: ActivePrompt | null) => void;
  openGatewayPreview: (id: Exclude<RealmId, 'hub'> | null) => void;
  openAgentDialogue: (id: AgentId | null) => void;
  openExhibit: (ex: WorldState['activeExhibit']) => void;
  setMapOpen: (open: boolean) => void;
  setPaused: (paused: boolean) => void;
  startTour: () => void;
  stopTour: () => void;
  toggleTourPause: () => void;
  setTourStep: (step: number) => void;
  setPointerLocked: (locked: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  setSensitivity: (v: number) => void;
  setInvertLook: (v: boolean) => void;
  setQuality: (q: QualityTier) => void;
  showWelcomeBanner: (msg: string | null) => void;
  triggerInteract: () => void;
}

const WorldContext = createContext<WorldState | null>(null);

export const WorldProvider: React.FC<{ children: React.ReactNode; webglSupported: boolean }> = ({
  children,
  webglSupported,
}) => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [mode, setModeState] = useState<ExperienceMode>(webglSupported ? 'entry' : 'compact');
  const [currentRealm, setCurrentRealm] = useState<RealmId>('hub');
  const [visitedRealms, setVisitedRealms] = useState<RealmId[]>(['hub']);
  const [activePrompt, setActivePrompt] = useState<ActivePrompt | null>(null);
  const [previewGateway, setPreviewGateway] = useState<Exclude<RealmId, 'hub'> | null>(null);
  const [activeAgent, setActiveAgent] = useState<AgentId | null>(null);
  const [activeExhibit, setActiveExhibit] = useState<WorldState['activeExhibit']>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourPaused, setTourPaused] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [pointerLocked, setPointerLocked] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(!!prefersReduced);
  const [muted, setMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.35);
  const [sensitivity, setSensitivity] = useState(1.0);
  const [invertLook, setInvertLook] = useState(false);
  const [quality, setQuality] = useState<QualityTier>(
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'low' : 'medium'
  );
  const [welcomeBanner, setWelcomeBanner] = useState<string | null>(null);

  const mobileInput = useRef({ moveX: 0, moveY: 0, lookDX: 0, lookDY: 0, run: false, jump: false });

  const setMode = useCallback((next: ExperienceMode) => {
    setModeState(next);
    setPaused(false);
    setMapOpen(false);
    setPreviewGateway(null);
    setActiveAgent(null);
    setActiveExhibit(null);
  }, []);

  const enterRealm = useCallback((realm: RealmId) => {
    soundEngine.playPortalEnter();
    setCurrentRealm(realm);
    setVisitedRealms((prev) => (prev.includes(realm) ? prev : [...prev, realm]));
    setPreviewGateway(null);
    setMapOpen(false);
    setActivePrompt(null);
    setActiveAgent(null);
    setActiveExhibit(null);
    setPaused(false);
    setModeState('immersive');
  }, []);

  const openGatewayPreview = useCallback((id: Exclude<RealmId, 'hub'> | null) => {
    setPreviewGateway(id);
    if (id) {
      soundEngine.playInteract();
      setActiveAgent(null);
      setActiveExhibit(null);
    }
  }, []);

  const openAgentDialogue = useCallback((id: AgentId | null) => {
    setActiveAgent(id);
    if (id) {
      soundEngine.playInteract();
      setPreviewGateway(null);
      setActiveExhibit(null);
    }
  }, []);

  const openExhibit = useCallback((ex: WorldState['activeExhibit']) => {
    setActiveExhibit(ex);
    if (ex) {
      soundEngine.playInteract();
      setPreviewGateway(null);
      setActiveAgent(null);
    }
  }, []);

  const startTour = useCallback(() => {
    setCurrentRealm('hub');
    setTourActive(true);
    setTourPaused(false);
    setTourStep(0);
    setPaused(false);
    setMapOpen(false);
    setPreviewGateway(null);
    setActiveAgent(null);
  }, []);

  const stopTour = useCallback(() => {
    setTourActive(false);
    setTourPaused(false);
  }, []);

  const toggleTourPause = useCallback(() => {
    setTourPaused((p) => !p);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      soundEngine.setMuted(!m);
      return !m;
    });
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    soundEngine.setVolume(v);
  }, []);

  const triggerInteract = useCallback(() => {
    if (!activePrompt || paused || mapOpen || previewGateway || activeAgent || activeExhibit) return;
    if (activePrompt.type === 'gateway') {
      openGatewayPreview(activePrompt.targetId as Exclude<RealmId, 'hub'>);
    } else if (activePrompt.type === 'agent') {
      openAgentDialogue(activePrompt.targetId as AgentId);
    } else if (activePrompt.type === 'return') {
      enterRealm('hub');
    } else if (activePrompt.type === 'exhibit') {
      soundEngine.playInteract();
      window.dispatchEvent(new CustomEvent('myworld:exhibit', { detail: activePrompt.targetId }));
    }
  }, [activePrompt, paused, mapOpen, previewGateway, activeAgent, activeExhibit, openGatewayPreview, openAgentDialogue, enterRealm]);

  return (
    <WorldContext.Provider
      value={{
        mode,
        currentRealm,
        visitedRealms,
        activePrompt,
        previewGateway,
        activeAgent,
        activeExhibit,
        mapOpen,
        paused,
        tourActive,
        tourPaused,
        tourStep,
        pointerLocked,
        reducedMotion,
        muted,
        volume,
        sensitivity,
        invertLook,
        quality,
        welcomeBanner,
        webglSupported,
        mobileInput,
        setMode,
        enterRealm,
        setActivePrompt,
        openGatewayPreview,
        openAgentDialogue,
        openExhibit,
        setMapOpen,
        setPaused,
        startTour,
        stopTour,
        toggleTourPause,
        setTourStep,
        setPointerLocked,
        setReducedMotion,
        toggleMute,
        setVolume,
        setSensitivity,
        setInvertLook,
        setQuality,
        showWelcomeBanner: setWelcomeBanner,
        triggerInteract,
      }}
    >
      {children}
    </WorldContext.Provider>
  );
};

export function useWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error('useWorld must be used within WorldProvider');
  return ctx;
}
