import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Blob() {
  const mesh = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mouse.current.x = state.pointer.x;
    mouse.current.y = state.pointer.y;
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.08 + mouse.current.y * 0.25;
      mesh.current.rotation.y = t * 0.12 + mouse.current.x * 0.35;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.8}>
      <mesh ref={mesh} scale={1.65}>
        <icosahedronGeometry args={[1, 24]} />
        <MeshDistortMaterial
          color="#b8ff3c"
          emissive="#7c5cff"
          emissiveIntensity={0.15}
          roughness={0.15}
          metalness={0.4}
          distort={0.42}
          speed={1.6}
          wireframe={false}
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const ref = useRef();
  const count = 700;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.025;
    ref.current.rotation.x = t * 0.012;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        opacity={0.45}
      />
    </Points>
  );
}

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.02;
    camera.position.y += (pointer.y * 0.4 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 4]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-4, -2, -3]} intensity={1} color="#7c5cff" />
      <ParticleField />
      <Blob />
      <Rig />
      <fog attach="fog" args={[new THREE.Color("#05050a"), 6, 13]} />
    </Canvas>
  );
}
