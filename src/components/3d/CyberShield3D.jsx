import React, { useRef, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { Shield } from 'lucide-react';
import * as THREE from 'three';

function HeroKnot() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.25;
    meshRef.current.rotation.y += delta * 0.35;
    
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, state.pointer.x * 0.4, 0.05);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, state.pointer.y * 0.4, 0.05);
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <meshStandardMaterial
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.6}
          emissive="#0369a1"
          emissiveIntensity={0.8}
        />
      </mesh>
    </Float>
  );
}

class ShieldErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err) {
    console.warn('CyberShield3D WebGL Fallback:', err);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-64 md:h-80 flex flex-col items-center justify-center bg-slate-950/60 rounded-2xl border border-cyan-500/30 p-6 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center animate-pulse">
            <Shield className="w-8 h-8 text-cyan-300" />
          </div>
          <div className="text-xs font-mono text-cyan-300 font-bold">2D Cyber Core Shield Active</div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function CyberShield3D() {
  return (
    <ShieldErrorBoundary>
      <div className="w-full h-64 md:h-80 relative bg-slate-950/40 rounded-2xl border border-cyan-500/20 overflow-hidden shadow-2xl">
        <div className="absolute top-3 left-4 z-10 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
          <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-widest">3D Spatial Core Render</span>
        </div>
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#06b6d4" />
          <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#10b981" />
          <pointLight position={[0, 0, 2]} intensity={1.2} color="#8b5cf6" />
          <HeroKnot />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
        </Canvas>
      </div>
    </ShieldErrorBoundary>
  );
}
