import React, { useRef, useMemo, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { Globe } from 'lucide-react';

function WireframeGlobe() {
  const globeRef = useRef();
  const innerCoreRef = useRef();
  const ringRef = useRef();

  const threatMarkers = useMemo(() => {
    const markers = [];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const radius = 2.02;
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);
      const isCritical = i % 3 === 0;
      markers.push({ position: [x, y, z], isCritical, key: i });
    }
    return markers;
  }, []);

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.25;
      ringRef.current.rotation.x += delta * 0.1;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.3;
    }
  });

  return (
    <group>
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.8, 0.02, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.6} />
      </mesh>

      <mesh ref={globeRef}>
        <sphereGeometry args={[2, 36, 36]} />
        <meshStandardMaterial
          color="#0284c7"
          wireframe
          transparent
          opacity={0.35}
          emissive="#0369a1"
          emissiveIntensity={0.4}
        />
      </mesh>

      <mesh ref={innerCoreRef}>
        <icosahedronGeometry args={[1.2, 2]} />
        <meshStandardMaterial
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.2}
          emissive="#06b6d4"
          emissiveIntensity={0.8}
        />
      </mesh>

      {threatMarkers.map(m => (
        <group key={m.key} position={m.position}>
          <mesh>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial
              color={m.isCritical ? "#f43f5e" : "#10b981"}
              emissive={m.isCritical ? "#f43f5e" : "#10b981"}
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

class GlobeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err) {
    console.warn('HeroCyberGlobe WebGL Fallback:', err);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-cyan-950/20 rounded-2xl border border-cyan-500/30 p-6 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center animate-pulse">
            <Globe className="w-8 h-8 text-cyan-300" />
          </div>
          <div className="text-xs font-mono text-cyan-300 font-bold">2D Spatial Cyber Globe Active</div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function HeroCyberGlobe() {
  return (
    <GlobeErrorBoundary>
      <div className="w-full h-full min-h-[360px] relative flex items-center justify-center">
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} color="#06b6d4" />
          <pointLight position={[-10, -10, -5]} intensity={0.8} color="#10b981" />
          <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
            <WireframeGlobe />
          </Float>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
        </Canvas>
      </div>
    </GlobeErrorBoundary>
  );
}
