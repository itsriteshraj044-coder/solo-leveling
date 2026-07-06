import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { portalVertex, portalFragment } from '../shaders/portal';

export default function ShadowPortal() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#3B82F6') },
      uColorB: { value: new THREE.Color('#7C3AED') },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (matRef.current) matRef.current.uniforms.uTime.value += delta;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.15;
  });

  return (
    <group position={[0, 0, -2]}>
      {/* energy disc */}
      <mesh>
        <planeGeometry args={[7, 7]} />
        <shaderMaterial
          ref={matRef}
          uniforms={uniforms}
          vertexShader={portalVertex}
          fragmentShader={portalFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* glowing rim */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.55, 0.028, 16, 128]} />
        <meshBasicMaterial color="#38BDF8" toneMapped={false} />
      </mesh>
    </group>
  );
}
