import { useEffect, useState } from 'react';

/**
 * Detects touch/coarse-pointer devices reliably rather than relying solely on viewport width.
 */
export function useTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const check = () => {
      const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
      const touchPoints = typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0;
      setIsTouch(coarse || touchPoints);
    };
    check();
    const mq = window.matchMedia?.('(pointer: coarse)');
    mq?.addEventListener?.('change', check);
    return () => {
      mq?.removeEventListener?.('change', check);
    };
  }, []);

  return isTouch;
}
