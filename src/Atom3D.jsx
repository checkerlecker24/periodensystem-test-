import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

// Electron shell configurations (max electrons per shell: 2, 8, 18, 32, 32, 18, 8)
const shellCapacity = [2, 8, 18, 32, 32, 18, 8];

function getElectronsPerShell(atomicNumber) {
  let remaining = atomicNumber;
  const shells = [];
  for (let i = 0; i < shellCapacity.length && remaining > 0; i++) {
    const cap = Math.min(shellCapacity[i], remaining);
    shells.push(cap);
    remaining -= cap;
  }
  return shells;
}

function Nucleus({ atomicNumber, color }) {
  const radius = 0.3 + atomicNumber * 0.012;
  return (
    <mesh>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
    </mesh>
  );
}

function ElectronShell({ radius, electronCount, shellIndex, speed }) {
  const electrons = useMemo(() => {
    const arr = [];
    for (let i = 0; i < electronCount; i++) {
      const angle = (i / electronCount) * Math.PI * 2;
      arr.push({ angle, offset: (Math.random() - 0.5) * 0.05 });
    }
    return arr;
  }, [electronCount]);

  const groupRef = useRef();

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed;
      groupRef.current.rotation.x += delta * speed * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2 + (shellIndex * 0.2), 0, shellIndex * 0.3]}>
        <torusGeometry args={[radius, 0.015, 16, 80]} />
        <meshStandardMaterial color="#8899aa" opacity={0.5} transparent roughness={0.6} />
      </mesh>
      {/* Electrons */}
      {electrons.map((e, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(e.angle) * (radius + e.offset),
            Math.sin(e.angle) * (radius + e.offset) * 0.3,
            Math.sin(e.angle) * (radius + e.offset) * 0.8,
          ]}
        >
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#ffcc00" emissive="#ff8800" emissiveIntensity={0.6} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function AtomModel({ atomicNumber, categoryColor }) {
  const shells = useMemo(() => getElectronsPerShell(atomicNumber), [atomicNumber]);

  return (
    <group>
      <Nucleus atomicNumber={atomicNumber} color={categoryColor} />
      {shells.map((count, i) => (
        <ElectronShell
          key={i}
          radius={0.8 + i * 0.7}
          electronCount={count}
          shellIndex={i}
          speed={0.4 - i * 0.04}
        />
      ))}
    </group>
  );
}

export default function Atom3D({ atomicNumber, categoryColor = '#7c3aed' }) {
  return (
    <div style={{ width: '100%', height: 320, borderRadius: 10, overflow: 'hidden', background: '#0a0a14' }}>
      <Canvas camera={{ position: [0, 2, 5.5], fov: 45 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1.5} />
        <pointLight position={[-3, -1, -3]} intensity={0.5} color="#4466cc" />
        <AtomModel atomicNumber={atomicNumber} categoryColor={categoryColor} />
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={2.5}
          maxDistance={10}
          autoRotate
          autoRotateSpeed={0.3}
        />
      </Canvas>
      <div style={{
        textAlign: 'center',
        fontSize: 11,
        color: '#888',
        padding: '4px 0',
        background: '#0a0a14',
      }}>
        🔄 Ziehen zum Drehen &bull; Scrollen zum Zoomen
      </div>
    </div>
  );
}
