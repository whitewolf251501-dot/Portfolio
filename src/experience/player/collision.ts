// Lightweight circular obstacle collision resolver for first-person movement

export interface CylinderObstacle {
  x: number;
  z: number;
  r: number;
}

export const PLAYER_RADIUS = 0.55;

export function resolvePlayerCollisions(
  x: number,
  z: number,
  arenaRadius: number,
  obstacles: CylinderObstacle[],
  playerRadius = PLAYER_RADIUS
): { x: number; z: number } {
  let px = x;
  let pz = z;

  // Push out of internal cylinder obstacles (monuments, agent pedestals, exhibits)
  for (const obs of obstacles) {
    const dx = px - obs.x;
    const dz = pz - obs.z;
    const dist = Math.hypot(dx, dz);
    const minDist = obs.r + playerRadius;
    if (dist < minDist) {
      if (dist > 0.0001) {
        const push = minDist - dist;
        px += (dx / dist) * push;
        pz += (dz / dist) * push;
      } else {
        pz += minDist;
      }
    }
  }

  // Outer arena clamp
  const distFromCenter = Math.hypot(px, pz);
  if (distFromCenter > arenaRadius) {
    const s = arenaRadius / distFromCenter;
    px *= s;
    pz *= s;
  }

  return { x: px, z: pz };
}
