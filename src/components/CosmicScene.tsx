import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial, Icosahedron, Torus, Sphere } from "@react-three/drei";
import { useRef, Suspense } from "react";
import type { Mesh, Group } from "three";

function FloatingGeo() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.05;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={1.2} floatIntensity={2}>
        <Icosahedron args={[1.2, 1]} position={[-3.2, 0.5, -1]}>
          <MeshDistortMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={0.4}
            distort={0.4}
            speed={2}
            roughness={0.15}
            metalness={0.8}
          />
        </Icosahedron>
      </Float>

      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={2.2}>
        <Torus args={[0.9, 0.28, 32, 100]} position={[3.4, -0.4, -0.5]}>
          <MeshDistortMaterial
            color="#e879f9"
            emissive="#a21caf"
            emissiveIntensity={0.5}
            distort={0.2}
            speed={1.5}
            roughness={0.1}
            metalness={0.9}
          />
        </Torus>
      </Float>

      <Float speed={1.1} rotationIntensity={1.6} floatIntensity={1.6}>
        <Sphere args={[0.55, 64, 64]} position={[0.2, 1.6, -2]}>
          <MeshDistortMaterial
            color="#8b5cf6"
            emissive="#6d28d9"
            emissiveIntensity={0.6}
            distort={0.5}
            speed={3}
            roughness={0.2}
            metalness={0.6}
          />
        </Sphere>
      </Float>

      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.8}>
        <mesh position={[-1.8, -1.6, -0.8]} rotation={[0.4, 0.6, 0]}>
          <torusKnotGeometry args={[0.42, 0.14, 128, 32]} />
          <MeshDistortMaterial
            color="#22d3ee"
            emissive="#0e7490"
            emissiveIntensity={0.5}
            distort={0.15}
            speed={2}
            roughness={0.1}
            metalness={0.95}
          />
        </mesh>
      </Float>
    </group>
  );
}

function ParallaxRig() {
  const rig = useRef<Group>(null);
  useFrame((state) => {
    if (!rig.current) return;
    const { x, y } = state.pointer;
    rig.current.rotation.y += (x * 0.35 - rig.current.rotation.y) * 0.04;
    rig.current.rotation.x += (-y * 0.25 - rig.current.rotation.x) * 0.04;
  });
  return (
    <group ref={rig}>
      <FloatingGeo />
    </group>
  );
}

export function CosmicScene() {
  return (
    <div className="fixed inset-0 -z-10 cosmic-bg">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <pointLight position={[10, 10, 10]} intensity={1.2} color="#22d3ee" />
          <pointLight position={[-10, -6, -6]} intensity={0.9} color="#e879f9" />
          <pointLight position={[0, -8, 4]} intensity={0.5} color="#8b5cf6" />
          <Stars radius={80} depth={40} count={4000} factor={3.5} saturation={0.2} fade speed={0.6} />
          <ParallaxRig />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_100%)]" />
    </div>
  );
}

/* Small inline showpiece for project cards */
export function MiniOrb({ hue = "#22d3ee" }: { hue?: string }) {
  return (
    <Canvas camera={{ position: [0, 0, 3], fov: 50 }} dpr={[1, 2]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={1.4} color={hue} />
      <pointLight position={[-3, -2, -2]} intensity={0.8} color="#e879f9" />
      <Float speed={2} rotationIntensity={2} floatIntensity={1.5}>
        <MiniShape hue={hue} />
      </Float>
    </Canvas>
  );
}

function MiniShape({ hue }: { hue: string }) {
  const ref = useRef<Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.x = s.clock.elapsedTime * 0.4;
    ref.current.rotation.y = s.clock.elapsedTime * 0.3;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1, 1]} />
      <MeshDistortMaterial
        color={hue}
        emissive={hue}
        emissiveIntensity={0.4}
        distort={0.45}
        speed={2.5}
        roughness={0.15}
        metalness={0.85}
      />
    </mesh>
  );
}
