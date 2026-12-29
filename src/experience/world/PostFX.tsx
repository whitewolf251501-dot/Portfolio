import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import { useWorld } from '../../state/worldStore';

/**
 * Single controlled, quality-tier-gated post-processing pipeline for MY WORLD.
 * - low: bypassed completely (zero EffectComposer overhead on mobile/low-tier GPUs)
 * - medium: multisampling=0, subtle mipmap bloom + vignette + ACES Filmic tone mapping
 * - high: multisampling=4, refined mipmap bloom + vignette + ACES Filmic tone mapping
 */
export function PostFX() {
  const { quality } = useWorld();

  if (quality === 'low') {
    return null;
  }

  const isHigh = quality === 'high';

  return (
    <EffectComposer multisampling={isHigh ? 4 : 0} enableNormalPass={false}>
      <Bloom
        mipmapBlur
        luminanceThreshold={1.0}
        luminanceSmoothing={0.22}
        intensity={isHigh ? 0.38 : 0.26}
      />
      <Vignette eskil={false} offset={0.34} darkness={isHigh ? 0.36 : 0.28} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
