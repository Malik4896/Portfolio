import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const STREAM_COUNT = 7;
const POINTS_PER_STREAM = 72;

function FlowWaves() {
  const linesRef = useRef([]);
  const particlesRef = useRef();

  const streamConfigs = useMemo(
    () =>
      Array.from({ length: STREAM_COUNT }, (_, idx) => ({
        yOffset: (idx - (STREAM_COUNT - 1) / 2) * 0.65,
        zOffset: -1.5 - idx * 0.35,
        speed: 0.45 + idx * 0.08,
        amplitude: 0.45 + (idx % 3) * 0.18,
        frequency: 0.42 + (idx % 2) * 0.14,
        phase: idx * 0.85,
        color: idx % 2 === 0 ? '#3B82F6' : '#0284C7',
        opacity: 0.22 + (idx % 3) * 0.05,
      })),
    []
  );

  const lineGeometries = useMemo(() => {
    return streamConfigs.map(() => {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(POINTS_PER_STREAM * 3);
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return geo;
    });
  }, [streamConfigs]);

  const particleData = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    const meta = Array.from({ length: count }, (_, i) => ({
      x: ((i / count) - 0.5) * 14,
      yBase: ((i % 9) - 4) * 0.65,
      z: -1.2 - (i % 5) * 0.55,
      speed: 0.35 + (i % 4) * 0.12,
      phase: i * 0.4,
    }));
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geo, meta, count };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    const targetX = state.pointer.x * 0.45;
    const targetY = state.pointer.y * 0.3;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.lookAt(0, 0, -1);

    streamConfigs.forEach((cfg, sIdx) => {
      const geo = lineGeometries[sIdx];
      const attr = geo.getAttribute('position');
      for (let i = 0; i < POINTS_PER_STREAM; i++) {
        const u = i / (POINTS_PER_STREAM - 1);
        const x = (u - 0.5) * 15;
        const wave =
          Math.sin(x * cfg.frequency + t * cfg.speed + cfg.phase) * cfg.amplitude +
          Math.cos(x * 0.22 - t * 0.35 + cfg.phase) * 0.25;
        const y = cfg.yOffset + wave;
        const z = cfg.zOffset + Math.sin(u * Math.PI * 2 + t * 0.3 + cfg.phase) * 0.45;
        attr.setXYZ(i, x, y, z);
      }
      attr.needsUpdate = true;
    });

    const pAttr = particleData.geo.getAttribute('position');
    for (let i = 0; i < particleData.count; i++) {
      const m = particleData.meta[i];
      m.x += delta * m.speed;
      if (m.x > 7.5) m.x = -7.5;
      const y = m.yBase + Math.sin(m.x * 0.5 + t * 0.7 + m.phase) * 0.45;
      const z = m.z + Math.cos(m.x * 0.35 + t * 0.4) * 0.3;
      pAttr.setXYZ(i, m.x, y, z);
    }
    pAttr.needsUpdate = true;
  });

  return (
    <group>
      {streamConfigs.map((cfg, idx) => (
        <line
          key={idx}
          ref={(el) => (linesRef.current[idx] = el)}
          geometry={lineGeometries[idx]}
        >
          <lineBasicMaterial color={cfg.color} transparent opacity={cfg.opacity} />
        </line>
      ))}

      <points ref={particlesRef} geometry={particleData.geo}>
        <pointsMaterial
          color="#2563EB"
          size={0.055}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function AmbientGeometry() {
  const icosaRef = useRef();
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (icosaRef.current) {
      icosaRef.current.rotation.y += delta * 0.14;
      icosaRef.current.rotation.x += delta * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.1;
    }
  });

  return (
    <group position={[1.8, 0.15, -0.8]}>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.4}>
        <mesh ref={icosaRef}>
          <icosahedronGeometry args={[1.85, 1]} />
          <meshStandardMaterial
            color="#3B82F6"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>
      </Float>
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[2.65, 0.014, 12, 90]} />
        <meshBasicMaterial color="#0284C7" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

export default function HeroScene3D({ inView }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={inView ? 'always' : 'never'}
      camera={{ position: [0, 0, 6.2], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="pointer-events-none"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 4, 4]} intensity={1.1} color="#3B82F6" />
      <FlowWaves />
      <AmbientGeometry />
    </Canvas>
  );
}
