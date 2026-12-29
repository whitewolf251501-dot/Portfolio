import React, { createContext, useContext, useId, useLayoutEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface LabelEntry {
  id: string;
  object: THREE.Object3D;
  content: React.ReactNode;
}

interface LabelStore {
  entriesRef: React.MutableRefObject<Map<string, LabelEntry>>;
  domRefs: React.MutableRefObject<Map<string, HTMLDivElement>>;
  register: (entry: LabelEntry) => void;
  updateContent: (id: string, content: React.ReactNode) => void;
  unregister: (id: string) => void;
  version: number;
}

const LabelContext = createContext<LabelStore | null>(null);

/**
 * Single shared projected DOM overlay provider for 3D world labels.
 * Replaces @react-three/drei <Html> (which creates a separate ReactDOM.createRoot
 * per label and triggers a React 19 removeChild NotFoundError on realm unmount).
 * All badges mount inside the main React root with zero per-frame React re-renders.
 */
export function WorldLabelProvider({ children }: { children: React.ReactNode }) {
  const entriesRef = useRef<Map<string, LabelEntry>>(new Map());
  const domRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const [version, setVersion] = useState(0);

  const storeRef = useRef<Omit<LabelStore, 'version'> | null>(null);
  if (!storeRef.current) {
    storeRef.current = {
      entriesRef,
      domRefs,
      register: (entry) => {
        entriesRef.current.set(entry.id, entry);
        setVersion((v) => v + 1);
      },
      updateContent: (id, content) => {
        const existing = entriesRef.current.get(id);
        if (existing && existing.content !== content) {
          existing.content = content;
          setVersion((v) => v + 1);
        }
      },
      unregister: (id) => {
        if (entriesRef.current.delete(id)) {
          domRefs.current.delete(id);
          setVersion((v) => v + 1);
        }
      },
    };
  }

  return (
    <LabelContext.Provider value={{ ...storeRef.current, version }}>
      {children}
    </LabelContext.Provider>
  );
}

/**
 * R3F scene anchor that registers a projected badge inside WorldLabelOverlay.
 * Inherits parent group transforms (position, rotation, scale).
 */
export function WorldLabel({
  position = [0, 0, 0],
  children,
}: {
  position?: [number, number, number];
  children: React.ReactNode;
}) {
  const ctx = useContext(LabelContext);
  const id = useId();
  const groupRef = useRef<THREE.Group>(null);
  const contentRef = useRef<React.ReactNode>(children);
  contentRef.current = children;

  useLayoutEffect(() => {
    if (!ctx || !groupRef.current) return;
    ctx.register({ id, object: groupRef.current, content: contentRef.current });
    return () => {
      ctx.unregister(id);
    };
  }, [ctx, id]);

  useLayoutEffect(() => {
    if (!ctx) return;
    ctx.updateContent(id, children);
  }, [ctx, id, children]);

  return <group ref={groupRef} position={position} />;
}

/**
 * Runs inside <Canvas> to project all registered WorldLabel anchors into screen space.
 * Updates DOM style transforms directly (zero React re-renders per frame).
 */
export function WorldLabelProjector() {
  const ctx = useContext(LabelContext);
  const { camera, size } = useThree();
  const worldPos = useRef(new THREE.Vector3());
  const projected = useRef(new THREE.Vector3());

  useFrame(() => {
    if (!ctx) return;
    const width = size.width;
    const height = size.height;
    const entries = ctx.entriesRef.current;
    const doms = ctx.domRefs.current;

    entries.forEach((entry, id) => {
      const el = doms.get(id);
      if (!el) return;
      entry.object.getWorldPosition(worldPos.current);
      projected.current.copy(worldPos.current).project(camera);

      const inFront =
        projected.current.z >= -1 &&
        projected.current.z <= 1 &&
        projected.current.x >= -1.25 &&
        projected.current.x <= 1.25 &&
        projected.current.y >= -1.25 &&
        projected.current.y <= 1.25;

      if (!inFront) {
        el.style.visibility = 'hidden';
        return;
      }

      const x = (projected.current.x * 0.5 + 0.5) * width;
      const y = (-projected.current.y * 0.5 + 0.5) * height;
      el.style.visibility = 'visible';
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    });
  });

  return null;
}

/**
 * Single DOM overlay layer rendered as a sibling to <Canvas> in the main React root.
 * Kept at z-10 so HUD (z-20) and dialogs (z-40) always sit cleanly above world badges.
 */
export function WorldLabelOverlay() {
  const ctx = useContext(LabelContext);
  if (!ctx) return null;
  const entries = Array.from(ctx.entriesRef.current.values());

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {entries.map((entry) => (
        <div
          key={entry.id}
          ref={(el) => {
            if (el) ctx.domRefs.current.set(entry.id, el);
            else ctx.domRefs.current.delete(entry.id);
          }}
          className="pointer-events-none fixed left-0 top-0 will-change-transform"
          style={{ visibility: 'hidden' }}
        >
          {entry.content}
        </div>
      ))}
    </div>
  );
}
