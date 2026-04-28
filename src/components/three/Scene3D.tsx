import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Icosahedron,
  Torus,
  Tetrahedron,
  Sphere,
  Ring,
  MeshDistortMaterial,
  Stars,
} from "@react-three/drei";
import * as THREE from "three";

const MINT = "#22e6b8";
const CYAN = "#5ed8f5";
const PURPLE = "#b76bf0";

const FloatingShape = ({
  position,
  color,
  scale = 1,
  speed = 1,
  geometry = "ico",
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
  speed?: number;
  geometry?: "ico" | "torus" | "tetra" | "sphere" | "ring";
}) => {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.15 * speed;
    ref.current.rotation.y += delta * 0.2 * speed;
  });

  const standardMat = (
    <meshStandardMaterial
      color={color}
      roughness={0.25}
      metalness={0.7}
      emissive={color}
      emissiveIntensity={0.3}
      transparent
      opacity={0.85}
    />
  );

  return (
    <Float speed={1.2 * speed} rotationIntensity={0.6} floatIntensity={1.4}>
      {geometry === "ico" ? (
        <Icosahedron ref={ref} args={[1, 1]} position={position} scale={scale}>
          <MeshDistortMaterial
            color={color}
            distort={0.35}
            speed={1.2}
            roughness={0.2}
            metalness={0.6}
            transparent
            opacity={0.85}
          />
        </Icosahedron>
      ) : geometry === "torus" ? (
        <Torus ref={ref} args={[1, 0.32, 24, 80]} position={position} scale={scale}>
          {standardMat}
        </Torus>
      ) : geometry === "tetra" ? (
        <Tetrahedron ref={ref} args={[1, 0]} position={position} scale={scale}>
          {standardMat}
        </Tetrahedron>
      ) : geometry === "sphere" ? (
        <Sphere ref={ref} args={[1, 32, 32]} position={position} scale={scale}>
          {standardMat}
        </Sphere>
      ) : (
        <Ring ref={ref} args={[0.7, 1, 48]} position={position} scale={scale}>
          <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.7} />
        </Ring>
      )}
    </Float>
  );
};

const ParticleField = () => {
  const ref = useRef<THREE.Points>(null!);
  const { positions, count } = useMemo(() => {
    const c = 800;
    const arr = new Float32Array(c * 3);
    for (let i = 0; i < c; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5;
    }
    return { positions: arr, count: c };
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={MINT}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color={MINT} />
      <pointLight position={[-6, -3, 4]} intensity={1.2} color={PURPLE} />
      <pointLight position={[6, 3, -2]} intensity={1} color={CYAN} />

      <Stars radius={40} depth={30} count={1500} factor={3} saturation={0} fade speed={0.6} />
      <ParticleField />

      <FloatingShape position={[-4, 1.5, -2]} color={MINT} scale={1.1} speed={0.9} />
      <FloatingShape position={[4.5, -1.2, -3]} color={CYAN} scale={1.4} speed={0.7} geometry="torus" />
      <FloatingShape position={[2, 2.5, -4]} color={PURPLE} scale={0.8} speed={1.1} />
      <FloatingShape position={[-3.5, -2.2, -3]} color={CYAN} scale={0.7} speed={1} geometry="torus" />
      <FloatingShape position={[0, 0, -6]} color={MINT} scale={1.6} speed={0.5} />

      {/* Mini triangles */}
      <FloatingShape position={[-2, 3, -1]} color={MINT} scale={0.35} speed={1.4} geometry="tetra" />
      <FloatingShape position={[5, 2, -2]} color={PURPLE} scale={0.4} speed={1.2} geometry="tetra" />
      <FloatingShape position={[-5, -0.5, -1]} color={CYAN} scale={0.3} speed={1.6} geometry="tetra" />
      <FloatingShape position={[1.5, -3, -2]} color={MINT} scale={0.28} speed={1.5} geometry="tetra" />

      {/* Mini circles / spheres */}
      <FloatingShape position={[3, 3.5, -1.5]} color={CYAN} scale={0.22} speed={1.3} geometry="sphere" />
      <FloatingShape position={[-1.5, -3.2, -1]} color={PURPLE} scale={0.18} speed={1.7} geometry="sphere" />
      <FloatingShape position={[-4, 3, -2]} color={MINT} scale={0.2} speed={1.4} geometry="sphere" />
      <FloatingShape position={[4, -2.8, -1.5]} color={CYAN} scale={0.16} speed={1.8} geometry="sphere" />

      {/* Glowing rings */}
      <FloatingShape position={[-3, 2, -4]} color={MINT} scale={0.5} speed={0.8} geometry="ring" />
      <FloatingShape position={[3.5, -1.5, -5]} color={PURPLE} scale={0.7} speed={0.6} geometry="ring" />
    </>
  );
};

export const Scene3D = () => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      {/* Soft overlay so foreground content stays readable */}
      <div className="absolute inset-0 bg-background/55" />
    </div>
  );
};