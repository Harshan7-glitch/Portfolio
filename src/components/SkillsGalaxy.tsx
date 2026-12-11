import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, Stars } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import type { Group } from "three";
import { galaxySkills, type GalaxyNode } from "@/data/portfolio";

const GROUP_COLORS: Record<GalaxyNode["group"], string> = {
  "AI & ML": "#38bdf8",
  Development: "#bae6fd",
  Simulation: "#0ea5e9",
  Leadership: "#e0f2fe",
};

function GalaxyCore({ activeGroup }: { activeGroup: GalaxyNode["group"] | "All" }) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const positions = useMemo(() => {
    const phi = Math.PI * (3 - Math.sqrt(5));
    return galaxySkills.map((node, i) => {
      const y = 1 - (i / (galaxySkills.length - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const r = 3.2 + (i % 3) * 0.45;
      return {
        node,
        pos: [Math.cos(theta) * radiusAtY * r, y * 2.2, Math.sin(theta) * radiusAtY * r] as [
          number,
          number,
          number,
        ],
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current && !hovered) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[0.75, 1]} />
        <meshStandardMaterial
          color="#7dd3fc"
          emissive="#0369a1"
          emissiveIntensity={0.65}
          wireframe
        />
      </mesh>

      {positions.map(({ node, pos }) => {
        const dimmed = activeGroup !== "All" && node.group !== activeGroup;
        const isHovered = hovered === node.label;
        const color = GROUP_COLORS[node.group];
        return (
          <Float key={node.label} speed={1.5} floatIntensity={0.45} rotationIntensity={0.2}>
            <group position={pos}>
              <mesh
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHovered(node.label);
                }}
                onPointerOut={() => setHovered(null)}
              >
                <sphereGeometry args={[isHovered ? 0.16 : 0.11, 16, 16]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={dimmed ? 0.15 : isHovered ? 1.4 : 0.8}
                  transparent
                  opacity={dimmed ? 0.28 : 1}
                />
              </mesh>
              <Html center distanceFactor={8} style={{ pointerEvents: "none" }}>
                <span
                  className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur transition-opacity ${
                    dimmed
                      ? "border-white/5 bg-black/40 text-white/30"
                      : isHovered
                        ? "border-[color:var(--ocean)] bg-black/85 text-ocean shadow-ocean-glow"
                        : "border-[color:var(--ocean)]/25 bg-black/65 text-foreground/90"
                  }`}
                >
                  {node.label}
                </span>
              </Html>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

export function SkillsGalaxy({ activeGroup }: { activeGroup: GalaxyNode["group"] | "All" }) {
  return (
    <div className="relative h-[460px] w-full md:h-[540px]">
      <Canvas camera={{ position: [0, 0.5, 7.6], fov: 48 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[8, 8, 8]} intensity={1.4} color="#38bdf8" />
          <pointLight position={[-8, -6, -6]} intensity={0.7} color="#bae6fd" />
          <Stars
            radius={50}
            depth={30}
            count={1800}
            factor={2.5}
            saturation={0.15}
            fade
            speed={0.4}
          />
          <GalaxyCore activeGroup={activeGroup} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            rotateSpeed={0.6}
          />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur">
        Drag to orbit · Filter by track above
      </div>
    </div>
  );
}
