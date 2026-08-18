import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, Html } from "@react-three/drei";
import * as THREE from "three";
import { feature } from "topojson-client";
import worldTopo from "world-atlas/countries-110m.json";

const RADIUS = 1.7;
// Bengaluru, India
const HOME_LAT = 12.97;
const HOME_LON = 77.59;

// Tracks normalized scroll progress (0-1) without extra deps, works fine alongside Lenis.
function useScrollProgress() {
  const ref = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ref.current = max > 0 ? window.scrollY / max : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return ref;
}

// Evenly distributed points on a sphere.
function fibonacciSphere(count, radius) {
  const arr = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    arr[i * 3] = Math.cos(theta) * r * radius;
    arr[i * 3 + 1] = y * radius;
    arr[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return arr;
}

// Builds one merged line-segment buffer from every country border ring in the topojson data.
function buildCountryLineSegments(radius) {
  const countries = feature(worldTopo, worldTopo.objects.countries).features;
  const positions = [];

  countries.forEach((f) => {
    const polygons = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    polygons.forEach((polygon) => {
      polygon.forEach((ring) => {
        for (let i = 0; i < ring.length - 1; i++) {
          const [lon1, lat1] = ring[i];
          const [lon2, lat2] = ring[i + 1];
          const p1 = latLonToVector3(lat1, lon1, radius);
          const p2 = latLonToVector3(lat2, lon2, radius);
          positions.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
        }
      });
    });
  });

  return new Float32Array(positions);
}

function CountryLines({ radius }) {
  const positions = useMemo(() => buildCountryLineSegments(radius), [radius]);
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#dcdce4" transparent opacity={0.55} />
    </lineSegments>
  );
}

function latLonToVector3(lat, lon, radius) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function HomeNode({ position }) {
  const group = useRef();
  const core = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  useEffect(() => {
    if (!group.current) return;
    const dir = position.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    group.current.quaternion.copy(quat);
  }, [position]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (core.current) core.current.scale.setScalar(1 + Math.sin(t * 3) * 0.25);
    [ring1, ring2].forEach((r, i) => {
      if (!r.current) return;
      const phase = (t * 0.5 + i * 0.5) % 1;
      r.current.scale.setScalar(0.4 + phase * 2.2);
      r.current.material.opacity = 0.55 * (1 - phase);
    });
  });

  return (
    <group ref={group} position={position}>
      <mesh ref={core}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#b8ff3c" toneMapped={false} />
      </mesh>
      <mesh ref={ring1}>
        <ringGeometry args={[0.05, 0.064, 32]} />
        <meshBasicMaterial color="#b8ff3c" transparent opacity={0.5} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <mesh ref={ring2}>
        <ringGeometry args={[0.05, 0.064, 32]} />
        <meshBasicMaterial color="#b8ff3c" transparent opacity={0.5} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <Html center distanceFactor={7} style={{ pointerEvents: "none" }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.08em",
            color: "#b8ff3c",
            whiteSpace: "nowrap",
            transform: "translateY(-22px)",
            textTransform: "uppercase",
          }}
        >
          Bengaluru
        </div>
      </Html>
    </group>
  );
}

function Globe({ scrollRef }) {
  const group = useRef();
  const grid = useRef();
  const dust = useRef();

  const dustPositions = useMemo(() => fibonacciSphere(140, RADIUS * 1.015), []);
  const homePos = useMemo(() => latLonToVector3(HOME_LAT, HOME_LON, RADIUS), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollRef.current;

    if (group.current) {
      // subtle, bounded drift (never leaves frame) + rotation carries most of the "parallax" feel
      group.current.position.y = -scroll * 0.8;
      group.current.position.x = scroll * 0.3;
      group.current.rotation.y = t * 0.08 + scroll * 2.4 + state.pointer.x * 0.2;
      group.current.rotation.x = scroll * 0.6 + state.pointer.y * 0.12;
      group.current.rotation.z = scroll * 0.25;
    }
    if (grid.current) grid.current.rotation.y = -t * 0.04;
    if (dust.current) dust.current.rotation.y = t * 0.02;
  });

  return (
    <group ref={group}>
      <mesh ref={grid}>
        <sphereGeometry args={[RADIUS, 28, 18]} />
        <meshBasicMaterial color="#8a8a9a" wireframe transparent opacity={0.16} />
      </mesh>

      <mesh scale={0.985}>
        <sphereGeometry args={[RADIUS, 24, 24]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.03} />
      </mesh>

      <CountryLines radius={RADIUS * 1.003} />

      <Points ref={dust} positions={dustPositions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#f0f0f5"
          size={0.02}
          sizeAttenuation
          depthWrite={false}
          opacity={0.4}
        />
      </Points>

      <HomeNode position={homePos} />
    </group>
  );
}

function Starfield() {
  const ref = useRef();
  const count = 300;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 6;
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
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.012;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.012}
        sizeAttenuation
        depthWrite={false}
        opacity={0.25}
      />
    </Points>
  );
}

function ContextWatcher() {
  const { gl } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const onLost = (e) => {
      e.preventDefault();
      console.warn("WebGL context lost — will restore automatically.");
    };
    canvas.addEventListener("webglcontextlost", onLost, false);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [gl]);
  return null;
}

export default function BackgroundScene() {
  const scrollRef = useScrollProgress();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 3, 4]} intensity={0.8} color="#ffffff" />
        <ContextWatcher />
        <Starfield />
        <Globe scrollRef={scrollRef} />
        <fog attach="fog" args={["#05050a", 6.5, 13]} />
      </Canvas>
    </div>
  );
}
