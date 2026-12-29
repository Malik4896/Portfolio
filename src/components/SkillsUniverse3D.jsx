import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';

function SkillNode({ cluster, position, isSelected, onSelect }) {
  const meshRef = useRef();

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.45;
      meshRef.current.rotation.x += delta * 0.25;
    }
  });

  return (
    <group position={position}>
      {/* Connection Line to Origin */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, 0, 0, -position[0], -position[1], -position[2]])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={isSelected ? '#2563EB' : '#94A3B8'}
          transparent
          opacity={isSelected ? 0.85 : 0.35}
        />
      </line>

      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.35}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(cluster.id);
          }}
          scale={isSelected ? 1.28 : 1}
        >
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color={isSelected ? '#2563EB' : cluster.color}
            emissive={isSelected ? '#1D4ED8' : '#000000'}
            emissiveIntensity={isSelected ? 0.35 : 0}
            roughness={0.25}
            metalness={0.55}
          />
        </mesh>
      </Float>

      <Html distanceFactor={8} position={[0, -0.62, 0]} center>
        <button
          type="button"
          onClick={() => onSelect(cluster.id)}
          className={`whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-all shadow-sm ${
            isSelected
              ? 'border-electric bg-deep-navy text-white'
              : 'border-slate-200 bg-white text-deep-navy hover:border-electric hover:text-electric'
          }`}
        >
          {cluster.shortTitle}
        </button>
      </Html>
    </group>
  );
}

function UniverseGroup({ clusters, selectedId, onSelect }) {
  const groupRef = useRef();
  const coreRef = useRef();

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.2;
      coreRef.current.rotation.z += delta * 0.1;
    }
  });

  const radius = 2.65;

  return (
    <group ref={groupRef}>
      {/* Central Rotating Geometric Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.82, 1]} />
        <meshStandardMaterial color="#2563EB" wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshStandardMaterial color="#101827" metalness={0.75} roughness={0.2} />
      </mesh>

      {/* Orbital Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.014, 12, 96]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.35} />
      </mesh>

      {/* Six Organized Technology Clusters */}
      {clusters.map((cluster, idx) => {
        const angle = (idx / clusters.length) * Math.PI * 2;
        const yOffset = idx % 2 === 0 ? 0.38 : -0.38;
        const pos = [Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius];
        return (
          <SkillNode
            key={cluster.id}
            cluster={cluster}
            position={pos}
            isSelected={selectedId === cluster.id}
            onSelect={onSelect}
          />
        );
      })}
    </group>
  );
}

export default function SkillsUniverse3D({ clusters, selectedId, onSelect, inView }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={inView ? 'always' : 'never'}
      camera={{ position: [0, 1.8, 6.4], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.85} />
      <pointLight position={[5, 5, 5]} intensity={1.4} color="#67E8F9" />
      <pointLight position={[-5, -3, -5]} intensity={0.9} color="#3B82F6" />
      <UniverseGroup clusters={clusters} selectedId={selectedId} onSelect={onSelect} />
    </Canvas>
  );
}
