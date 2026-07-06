import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { useAppStore } from '../store/useAppStore';

/** Lerps the camera toward the pointer for a parallax / depth effect. */
function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3());

  useFrame(() => {
    target.current.set(pointer.x * 0.8, pointer.y * 0.5, 6);
    camera.position.lerp(target.current, 0.04);
    camera.lookAt(0, 0, -2);
  });
  return null;
}

function SceneContents() {
  return (
    <>
      {/* transparent background so the hero <video> shows through the WebGL */}
      <fog attach="fog" args={['#050507', 7, 18]} />

      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 2]} intensity={40} color="#3B82F6" distance={20} />
      <pointLight position={[4, 3, 3]} intensity={20} color="#7C3AED" distance={18} />
      <pointLight position={[-4, -2, 2]} intensity={14} color="#06B6D4" distance={16} />

      {/* portal, particles and floating shards all removed — clean hero */}
      <CameraRig />

      <EffectComposer multisampling={0}>
        <Bloom intensity={1.15} luminanceThreshold={0.15} luminanceSmoothing={0.9} mipmapBlur radius={0.8} />
        <ChromaticAberration
          offset={new THREE.Vector2(0.0006, 0.0009)}
          blendFunction={BlendFunction.NORMAL}
          radialModulation={false}
          modulationOffset={0}
        />
        <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.35} />
        <Vignette eskil={false} offset={0.15} darkness={0.95} />
      </EffectComposer>

      <AdaptiveDpr pixelated />
    </>
  );
}

export default function HeroScene() {
  const webgl = useAppStore((s) => s.webglEnabled);
  const reduced = useAppStore((s) => s.reducedMotion);

  if (!webgl) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.25),transparent_60%)]" />
    );
  }

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, reduced ? 1 : 2]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 6], fov: 55 }}
      frameloop={reduced ? 'demand' : 'always'}
    >
      <Suspense fallback={null}>
        <SceneContents />
      </Suspense>
    </Canvas>
  );
}
