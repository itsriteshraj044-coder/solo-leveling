import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Shard {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number;
}

/** Floating crystalline weapon-shards / debris orbiting the portal. */
export default function FloatingShards({ count = 14 }: { count?: number }) {
  const group = useRef<THREE.Group>(null);

  const shards = useMemo<Shard[]>(() => {
    return Array.from({ length: count }, () => ({
      position: [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4 - 1],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
      scale: Math.random() * 0.25 + 0.08,
      speed: Math.random() * 0.5 + 0.2,
    }));
  }, [count]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const s = shards[i];
      child.rotation.x += s.speed * 0.01;
      child.rotation.y += s.speed * 0.008;
      child.position.y = s.position[1] + Math.sin(t * s.speed + i) * 0.4;
    });
  });

  return (
    <group ref={group}>
      {shards.map((s, i) => (
        <mesh key={i} position={s.position} rotation={s.rotation} scale={s.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? '#7C3AED' : '#38BDF8'}
            emissive={i % 3 === 0 ? '#7C3AED' : '#3B82F6'}
            emissiveIntensity={1.4}
            metalness={0.9}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
