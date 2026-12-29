import React, { Suspense, useMemo } from 'react';
import { Environment, useGLTF, useTexture } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorld } from '../../state/worldStore';

class AssetErrorBoundary extends React.Component<
  { fallback?: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback?: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

export function SafeHDRI({
  file,
  intensity = 0.75,
  background = false,
}: {
  file: string;
  intensity?: number;
  background?: boolean;
}) {
  return (
    <AssetErrorBoundary fallback={null}>
      <Suspense fallback={null}>
        <Environment files={file} environmentIntensity={intensity} background={background} />
      </Suspense>
    </AssetErrorBoundary>
  );
}

function GLTFPropInner({
  url,
  position,
  rotation = [0, 0, 0],
  scale = 1,
}: {
  url: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={position} rotation={rotation} scale={scale} />;
}

export function SafeGLTFProp(props: {
  url: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  fallback?: React.ReactNode;
}) {
  return (
    <AssetErrorBoundary fallback={props.fallback ?? null}>
      <Suspense fallback={props.fallback ?? null}>
        <GLTFPropInner
          url={props.url}
          position={props.position}
          rotation={props.rotation}
          scale={props.scale}
        />
      </Suspense>
    </AssetErrorBoundary>
  );
}

function PBRFloorMaterialInner({
  diffUrl,
  normalUrl,
  roughUrl,
  aoUrl,
  emissiveUrl,
  metalnessUrl,
  repeat = [6, 6],
  color = '#cbd5e1',
  metalness = 0.18,
  emissive = '#000000',
  emissiveIntensity = 0,
  normalScale = 1,
}: {
  diffUrl: string;
  normalUrl: string;
  roughUrl: string;
  aoUrl?: string;
  emissiveUrl?: string;
  metalnessUrl?: string;
  repeat?: [number, number];
  color?: string;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  normalScale?: number;
}) {
  const { gl } = useThree();
  const { quality } = useWorld();
  const mapDict = useMemo(() => {
    const d: Record<string, string> = {
      map: diffUrl,
      normalMap: normalUrl,
      roughnessMap: roughUrl,
    };
    if (aoUrl) d.aoMap = aoUrl;
    if (emissiveUrl) d.emissiveMap = emissiveUrl;
    if (metalnessUrl) d.metalnessMap = metalnessUrl;
    return d;
  }, [diffUrl, normalUrl, roughUrl, aoUrl, emissiveUrl, metalnessUrl]);

  const textures = useTexture(mapDict);

  useMemo(() => {
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    const targetAniso = Math.min(maxAniso, quality === 'low' ? 2 : quality === 'medium' ? 4 : 8);
    Object.values(textures).forEach((tex) => {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat[0], repeat[1]);
      tex.anisotropy = targetAniso;
      tex.needsUpdate = true;
    });
    if (textures.map) textures.map.colorSpace = THREE.SRGBColorSpace;
    if (textures.emissiveMap) textures.emissiveMap.colorSpace = THREE.SRGBColorSpace;
  }, [textures, repeat, gl, quality]);

  return (
    <meshStandardMaterial
      map={textures.map}
      normalMap={textures.normalMap}
      normalScale={new THREE.Vector2(normalScale, normalScale)}
      roughnessMap={textures.roughnessMap}
      aoMap={textures.aoMap}
      emissiveMap={textures.emissiveMap}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
      metalnessMap={textures.metalnessMap}
      color={color}
      metalness={metalness}
      roughness={0.85}
    />
  );
}

export function SafePBRMaterial(props: {
  diffUrl: string;
  normalUrl: string;
  roughUrl: string;
  aoUrl?: string;
  emissiveUrl?: string;
  metalnessUrl?: string;
  repeat?: [number, number];
  color?: string;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  normalScale?: number;
  fallbackColor?: string;
}) {
  const fallback = (
    <meshStandardMaterial
      color={props.fallbackColor ?? '#111726'}
      roughness={0.68}
      metalness={props.metalness ?? 0.28}
    />
  );
  return (
    <AssetErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <PBRFloorMaterialInner {...props} />
      </Suspense>
    </AssetErrorBoundary>
  );
}
