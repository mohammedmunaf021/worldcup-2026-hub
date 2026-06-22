import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, ContactShadows, PresentationControls } from "@react-three/drei";
import * as THREE from "three";

// An original, premium trophy silhouette — not a reproduction of any real
// tournament's trophy. Tall fluted cup, banded stem, dark plinth base.
function Trophy() {
  return (
    <group position={[0, -0.3, 0]} scale={1.5}>
      {/* Cup bowl — tall, fluted, open at the top */}
      <mesh position={[0, 1.75, 0]} castShadow>
        <latheGeometry
          args={[
            [
              [0, 0],
              [0.06, 0],
              [0.3, 0.08],
              [0.4, 0.4],
              [0.36, 0.85],
              [0.46, 1.15],
              [0.4, 1.35],
              [0.18, 1.5],
              [0.1, 1.55],
            ].map(([x, y]) => new THREE.Vector2(x, y)),
            64,
          ]}
        />
        <meshStandardMaterial color="#d9b766" metalness={1} roughness={0.15} envMapIntensity={1.6} />
      </mesh>

      {/* Vertical fluting accents around the bowl */}
      {Array.from({ length: 10 }).map((_, i) => {
        const angle = (i / 10) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.4, 2.15, Math.sin(angle) * 0.4]}
            rotation={[0, -angle, 0]}
          >
            <boxGeometry args={[0.04, 0.55, 0.02]} />
            <meshStandardMaterial color="#f0d98c" metalness={1} roughness={0.1} />
          </mesh>
        );
      })}

      {/* Banded stem */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.13, 1.0, 32]} />
        <meshStandardMaterial color="#c9a449" metalness={1} roughness={0.22} />
      </mesh>
      {[0.55, 0.95, 1.35].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <torusGeometry args={[0.14, 0.022, 16, 48]} />
          <meshStandardMaterial color="#e8cf86" metalness={1} roughness={0.12} />
        </mesh>
      ))}

      {/* Dark plinth base */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.46, 0.32, 40]} />
        <meshStandardMaterial color="#15171a" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.36, 0.12, 40]} />
        <meshStandardMaterial color="#d9b766" metalness={1} roughness={0.16} />
      </mesh>
    </group>
  );
}

// Original geometric match ball — gold-accented panels, not a real ball design.
function MatchBall3D() {
  return (
    <group position={[1.95, -0.55, 0.5]} scale={0.62}>
      <mesh castShadow>
        <icosahedronGeometry args={[0.5, 3]} />
        <meshStandardMaterial color="#f3f1e7" metalness={0.06} roughness={0.32} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => {
        const phi = Math.acos(-1 + (2 * i) / 12);
        const theta = Math.sqrt(12 * Math.PI) * phi;
        const r = 0.502;
        const x = r * Math.cos(theta) * Math.sin(phi);
        const y = r * Math.sin(theta) * Math.sin(phi);
        const z = r * Math.cos(phi);
        return (
          <mesh key={i} position={[x, y, z]} lookAt={[0, 0, 0]}>
            <circleGeometry args={[0.11, 5]} />
            <meshStandardMaterial color="#16241c" roughness={0.5} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
      {/* Thin gold seam ring for a premium accent */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.505, 0.01, 8, 64]} />
        <meshStandardMaterial color="#c9a449" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function TrophyScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        camera={{ position: [2.4, 1.7, 5.2], fov: 36 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 2]} intensity={1.8} castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-3, 2, -2]} intensity={0.7} color="#c9a449" />
        <pointLight position={[2, 0, 3]} intensity={0.4} color="#f3f1e7" />

        <Suspense fallback={null}>
          <PresentationControls
            global={false}
            enabled
            snap
            rotation={[0, 0, 0]}
            polar={[-0.15, 0.25]}
            azimuth={[-0.6, 0.6]}
            config={{ mass: 1, tension: 170, friction: 26 }}
          >
            <Float speed={1.1} rotationIntensity={0.45} floatIntensity={0.6}>
              <Trophy />
            </Float>
          </PresentationControls>
          <Float speed={1.7} rotationIntensity={1} floatIntensity={1.2}>
            <MatchBall3D />
          </Float>
          <Environment preset="city" />
        </Suspense>

        <ContactShadows position={[0, -1.05, 0]} opacity={0.5} scale={7} blur={2.4} far={2} color="#000000" />
      </Canvas>
    </div>
  );
}
