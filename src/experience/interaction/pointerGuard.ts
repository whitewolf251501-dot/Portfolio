// Shared guard preventing camera drag gestures from firing accidental click interactions on 3D objects

export interface PointerTracker {
  downX: number;
  downY: number;
  moved: boolean;
}

export const CLICK_DRAG_THRESHOLD_PX = 6;

export function createPointerTracker(): PointerTracker {
  return { downX: 0, downY: 0, moved: false };
}

export function isDragClick(
  downX: number,
  downY: number,
  upX: number,
  upY: number,
  threshold = CLICK_DRAG_THRESHOLD_PX
): boolean {
  return Math.hypot(upX - downX, upY - downY) > threshold;
}
