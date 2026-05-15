import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Max electrons per shell: K=2, L=8, M=18, N=32, O=32, P=18, Q=8
const shellCapacity = [2, 8, 18, 32, 32, 18, 8];

function getElectronsPerShell(atomicNumber) {
  let remaining = atomicNumber;
  const shells = [];
  for (let i = 0; i < shellCapacity.length && remaining > 0; i++) {
    const count = Math.min(shellCapacity[i], remaining);
    shells.push(count);
    remaining -= count;
  }
  return shells;
}

/**
 * Atomkern
 */
function Nucleus({ atomicNumber, color }) {
  const radius = 0.3 + Math.min(atomicNumber, 92) * 0.012;
  return (
    <mesh>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
    </mesh>
  );
}

/**
 * Eine Elektronenschale.
 *
 * ARCHITEKTUR (fix für R3F-prop-Konflikt):
 *   <group ref={tiltRef}>           ← statischer Tilt, NUR via useRef gesetzt
 *     <group ref={rotateRef}>       ← nur rotation.y wird via useFrame animiert
 *       <OrbitRing />               ← Torus, gleiche XY-Ebene wie Elektronen
 *       <Elektronen />              ← [cos(a)*r, sin(a)*r, 0]
 *     </group>
 *   </group>
 *
 * Dadurch überschreibt kein rotation-Prop jemals den animierten Y-Wert.
 */
function ElectronShell({ radius, electronCount, shellIndex, speed }) {
  // Feste Winkel für die Elektronen dieser Schale
  const electronAngles = useMemo(() => {
    return Array.from(
      { length: electronCount },
      (_, i) => (i / electronCount) * Math.PI * 2
    );
  }, [electronCount]);

  // ======== Refs für die zwei Gruppen ========
  const tiltGroup = useRef();    // statischer Kippwinkel
  const spinGroup = useRef();    // animierte Rotation um Y

  // Statischen Tilt EINMAL setzen – kein rotation-Prop am JSX
  const tiltX = 0.25 + (shellIndex % 5) * 0.35;
  const tiltZ = ((shellIndex * 2 + 1) % 4) * 0.22;

  useEffect(() => {
    if (tiltGroup.current) {
      tiltGroup.current.rotation.set(tiltX, 0, tiltZ);
    }
  }, [tiltX, tiltZ]);

  // Nur rotation.y animieren – keine andere Achse
  useFrame((_, delta) => {
    if (spinGroup.current) {
      spinGroup.current.rotation.y += delta * speed;
    }
  });

  return (
    <group ref={tiltGroup}>
      <group ref={spinGroup}>
        {/* Orbit-Ring als Torus in XY-Ebene (ring steht) */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.03, 12, 80]} />
          <meshStandardMaterial
            color="#506070"
            opacity={0.30}
            transparent
            roughness={0.5}
          />
        </mesh>

        {/* Elektronen auf Kreis in XY-Ebene (z = 0) */}
        {electronAngles.map((angle, i) => (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              Math.sin(angle) * radius,
              0,
            ]}
          >
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={0.6}
              roughness={0.15}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Gesamtmodell aus Kern + Schalen.
 */
function AtomModel({ atomicNumber, categoryColor }) {
  const shells = useMemo(
    () => getElectronsPerShell(atomicNumber),
    [atomicNumber]
  );

  return (
    <group>
      <Nucleus atomicNumber={atomicNumber} color={categoryColor} />
      {shells.map((count, i) => (
        <ElectronShell
          key={i}
          radius={0.7 + i * 0.65}
          electronCount={count}
          shellIndex={i}
          speed={0.5 - i * 0.05}
        />
      ))}
    </group>
  );
}

/**
 * Exportierte Komponente: 3D-Atomansicht.
 */
export default function Atom3D({ atomicNumber, categoryColor = '#7c3aed' }) {
  return (
    <div
      style={{
        width: '100%',
        height: 320,
        borderRadius: 10,
        overflow: 'hidden',
        background: '#0a0a14',
      }}
    >
      <Canvas camera={{ position: [0, 2, 5.5], fov: 45 }}>
        <ambientLight intensity={0.35} />
        <pointLight position={[6, 5, 5]} intensity={1.2} />
        <pointLight position={[-4, -1, -3]} intensity={0.4} color="#4466cc" />
        <AtomModel
          atomicNumber={atomicNumber}
          categoryColor={categoryColor}
        />
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={2.5}
          maxDistance={10}
          autoRotate
          autoRotateSpeed={0.3}
        />
      </Canvas>
      <div
        style={{
          textAlign: 'center',
          fontSize: 11,
          color: '#888',
          padding: '4px 0',
          background: '#0a0a14',
        }}
      >
        🔄 Ziehen zum Drehen &bull; Scrollen zum Zoomen
      </div>
    </div>
  );
}
