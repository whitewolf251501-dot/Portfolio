import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useWorld } from '../../state/worldStore';

/**
 * Lightweight rolling FPS observer that automatically steps graphics quality
 * down (high -> medium -> low) if sustained frame rate drops below 24 FPS.
 */
export function AdaptiveFpsGovernor() {
  const { quality, setQuality } = useWorld();
  const frames = useRef(0);
  const elapsed = useRef(0);
  const lowWindows = useRef(0);

  useFrame((_, rawDelta) => {
    if (quality === 'low') return;
    frames.current += 1;
    elapsed.current += Math.min(rawDelta, 0.25);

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
