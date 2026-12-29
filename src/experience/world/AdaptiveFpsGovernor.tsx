import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useWorld } from '../../state/worldStore';

const WARMUP_GRACE_S = 1.5;

/**
 * Lightweight rolling FPS observer that automatically steps graphics quality
 * down (high -> medium -> low) if sustained frame rate drops below 24 FPS.
 * Ignores a short warmup window after mode/realm changes so initial shader
 * compilation does not falsely downgrade capable GPUs.
 */
export function AdaptiveFpsGovernor() {
  const { quality, setQuality, currentRealm, mode } = useWorld();
  const frames = useRef(0);
  const elapsed = useRef(0);
  const lowWindows = useRef(0);
  const warmupRemaining = useRef(WARMUP_GRACE_S);

  useEffect(() => {
    frames.current = 0;
    elapsed.current = 0;
    lowWindows.current = 0;
    warmupRemaining.current = WARMUP_GRACE_S;
  }, [currentRealm, mode]);

  useFrame((_, rawDelta) => {
    if (quality === 'low') return;
    const dt = Math.min(rawDelta, 0.25);

    if (warmupRemaining.current > 0) {
      warmupRemaining.current -= dt;
      return;
    }

    frames.current += 1;
    elapsed.current += dt;

    if (elapsed.current >= 2.5) {
      const fps = frames.current / elapsed.current;
      frames.current = 0;
      elapsed.current = 0;
      if (fps < 24) {
        lowWindows.current += 1;
        if (lowWindows.current >= 2) {
          lowWindows.current = 0;
          setQuality(quality === 'high' ? 'medium' : 'low');
        }
      } else {
        lowWindows.current = 0;
      }
    }
  });

  return null;
}
