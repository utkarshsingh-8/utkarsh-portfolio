import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

function pointOnSphere(radius) {
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(Math.random() * 2 - 1);
  return [
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi),
  ];
}

function ParticleField({ count = 30 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        radius: 1.7 + Math.random() * 1.4,
        theta: Math.random() * Math.PI * 2,
        phi: Math.acos(Math.random() * 2 - 1),
        speed: 0.06 + Math.random() * 0.18,
        direction: Math.random() > 0.5 ? 1 : -1,
        wobble: Math.random() * 0.4,
      })),
    [count]
  );

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime;
    data.forEach((d, i) => {
      const angle = d.theta + t * d.speed * d.direction;
      const r = d.radius + Math.sin(t * 0.5 + i) * d.wobble;
      const x = r * Math.sin(d.phi) * Math.cos(angle);
      const y = r * Math.sin(d.phi) * Math.sin(angle);
      const z = r * Math.cos(d.phi);
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.6} />
    </instancedMesh>
  );
}

function NetworkLines({ count = 28 }) {
  const lines = useMemo(
    () =>
      Array.from({ length: count }, () => [
        pointOnSphere(1.5 + Math.random() * 1.4),
        pointOnSphere(1.5 + Math.random() * 1.4),
      ]),
    [count]
  );

  return (
    <>
      {lines.map((pts, i) => (
        <Line
          key={i}
          points={pts}
          color="#10b981"
          lineWidth={1.2}
          transparent
          opacity={0.4}
        />
      ))}
    </>
  );
}

function CenterIcosahedron() {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.05;
      ref.current.rotation.y += delta * 0.08;
    }
  });
  return (
    <group ref={ref}>
      <Icosahedron args={[1, 1]}>
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.7} />
      </Icosahedron>
      <Icosahedron args={[0.6, 1]}>
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.4}
          transparent
          opacity={0.15}
        />
      </Icosahedron>
    </group>
  );
}

function TiltGroup({ children }) {
  const ref = useRef();
  useFrame(({ mouse }) => {
    if (!ref.current) return;
    const targetX = -mouse.y * 0.14;
    const targetY = mouse.x * 0.14;
    ref.current.rotation.x += (targetX - ref.current.rotation.x) * 0.04;
    ref.current.rotation.y += (targetY - ref.current.rotation.y) * 0.04;
  });
  return <group ref={ref}>{children}</group>;
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 2, 3]} color="#10b981" intensity={2.2} />
      <pointLight position={[-3, -2, -3]} color="#3b82f6" intensity={1.4} />
      <TiltGroup>
        <CenterIcosahedron />
        <ParticleField count={30} />
        <NetworkLines count={28} />
      </TiltGroup>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}
