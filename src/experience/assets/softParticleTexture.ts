import * as THREE from 'three';

let cachedCircleTex: THREE.CanvasTexture | null = null;

/**
 * Generates a soft circular radial-gradient sprite texture so WebGL points
 * render as smooth glowing orbs instead of hard square pixels.
 */
export function getSoftParticleTexture(): THREE.CanvasTexture | undefined {
  if (typeof document === 'undefined') return undefined;
  if (cachedCircleTex) return cachedCircleTex;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.75)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  cachedCircleTex = new THREE.CanvasTexture(canvas);
  cachedCircleTex.needsUpdate = true;
  return cachedCircleTex;
}
