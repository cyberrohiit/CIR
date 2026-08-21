import React, { useRef, useState, useMemo, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { Shield, Lock, Eye, Zap, Radio, RefreshCw } from 'lucide-react';
import * as THREE from 'three';

// 3D Quantum Cyber Shield Geometry
function QuantumShieldCore({ mode }) {
  const outerRingRef = useRef();
  const innerCoreRef = useRef();
  const radarRef = useRef();
  const particlesRef = useRef();

  // Floating Cyber Security Nodes
  const nodes = useMemo(() => {
    const arr = [];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.2 + (i % 2) * 0.3;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 1.5;
      const status = i % 4 === 0 ? 'CRITICAL' : 'PROTECTED';
      arr.push({ position: [x, y, z], status, key: i });
    }
    return arr;
  }, []);

  // Frame Loop Animation with Mouse Interactivity
  useFrame((state, delta) => {
    const mouseX = state.pointer.x * 0.5;
    const mouseY = state.pointer.y * 0.5;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.3;
      outerRingRef.current.rotation.x = THREE.MathUtils.lerp(outerRingRef.current.rotation.x, Math.PI / 3 + mouseY * 0.4, 0.05);
      outerRingRef.current.rotation.y = THREE.MathUtils.lerp(outerRingRef.current.rotation.y, mouseX * 0.4, 0.05);
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.5;
      innerCoreRef.current.rotation.x += delta * 0.2;
    }

    if (radarRef.current) {
      radarRef.current.rotation.z -= delta * 0.8;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group>
      {/* Outer Holographic Encryption Ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.5, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.7}
          emissive="#06b6d4"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Mode 1: Quantum Shield Core */}
      {mode === 'shield' && (
        <group>
          <mesh ref={innerCoreRef}>
            <octahedronGeometry args={[1.6, 2]} />
            <meshStandardMaterial
              color="#38bdf8"
              wireframe
              transparent
              opacity={0.5}
              emissive="#0284c7"
              emissiveIntensity={0.8}
            />
          </mesh>

          <mesh>
            <dodecahedronGeometry args={[1.0, 1]} />
            <meshStandardMaterial
              color="#10b981"
              wireframe
              transparent
              opacity={0.3}
              emissive="#10b981"
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>
      )}

      {/* Mode 2: Cyber Threat Radar Core */}
      {mode === 'radar' && (
        <group>
          <mesh ref={radarRef} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[2.2, 2.2, 0.02, 32, 1, true]} />
            <meshStandardMaterial
              color="#f43f5e"
              wireframe
              transparent
              opacity={0.6}
              emissive="#f43f5e"
              emissiveIntensity={1.0}
            />
          </mesh>
          
          <mesh ref={innerCoreRef}>
            <icosahedronGeometry args={[1.4, 1]} />
            <meshStandardMaterial
              color="#f43f5e"
              wireframe
              transparent
              opacity={0.4}
              emissive="#e11d48"
              emissiveIntensity={0.9}
            />
          </mesh>
        </group>
      )}

      {/* Mode 3: Zero-Trust Cryptographic Core */}
      {mode === 'core' && (
        <group>
          <mesh ref={innerCoreRef}>
            <torusKnotGeometry args={[1.2, 0.35, 128, 32]} />
            <meshStandardMaterial
              color="#a855f7"
              wireframe
              transparent
              opacity={0.6}
              emissive="#7e22ce"
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
      )}

      {/* Floating Node Telemetry Points */}
      <group ref={particlesRef}>
        {nodes.map(n => (
          <mesh key={n.key} position={n.position}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial
              color={n.status === 'CRITICAL' ? '#f43f5e' : '#10b981'}
              emissive={n.status === 'CRITICAL' ? '#f43f5e' : '#10b981'}
              emissiveIntensity={1.8}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Local Error Boundary Fallback Guard
class VaultErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err) {
    console.warn('HolographicCyberVault3D WebGL Fallback:', err);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-cyan-950/20 rounded-3xl border border-cyan-500/30 p-6 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center animate-pulse">
            <Lock className="w-8 h-8 text-cyan-300" />
          </div>
          <div className="text-xs font-mono text-cyan-300 font-bold">2D Quantum Vault Active</div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function HolographicCyberVault3D() {
  const [mode, setMode] = useState('shield'); // 'shield' | 'radar' | 'core'

  return (
    <VaultErrorBoundary>
      <div className="w-full h-80 sm:h-[420px] relative rounded-3xl overflow-hidden border border-cyan-500/40 bg-slate-950/15 backdrop-blur-md shadow-2xl flex flex-col justify-between group hover:border-cyan-400 transition-all">
        
        {/* Top Interactive HUD Bar */}
        <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-auto gap-2">
          
          <div className="flex items-center gap-2 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-cyan-500/30 backdrop-blur-md shadow-md">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
            <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-wider">
              {mode === 'shield' ? '3D Quantum Shield' : mode === 'radar' ? 'Threat Radar' : 'Zero-Trust Core'}
            </span>
          </div>

          {/* Mode Switching Buttons */}
          <div className="flex items-center gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800 backdrop-blur-md shadow-md">
            <button
              onClick={() => setMode('shield')}
              className={`p-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                mode === 'shield'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
              title="Quantum Shield Mode"
            >
              <Shield className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMode('radar')}
              className={`p-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                mode === 'radar'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
              title="Threat Radar Scanner"
            >
              <Radio className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMode('core')}
              className={`p-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                mode === 'core'
                  ? 'bg-purple-500 text-white shadow-md shadow-purple-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
              title="Cryptographic Core"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* 3D WebGL R3F Interactive Canvas */}
        <div className="w-full h-full relative">
          <Canvas
            camera={{ position: [0, 0, 5.8], fov: 45 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} color="#06b6d4" />
            <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#10b981" />
            <pointLight position={[0, 0, 3]} intensity={1.4} color="#38bdf8" />

            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.7}>
              <QuantumShieldCore mode={mode} />
            </Float>

            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.2} />
          </Canvas>
        </div>

        {/* Bottom Holographic HUD Footer */}
        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none text-[10px] font-mono text-slate-300 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-cyan-500/20 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-emerald-400" />
            <span>AES-256 ENCRYPTED</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-cyan-300 font-bold">16 NODES ONLINE</span>
          </div>
        </div>

      </div>
    </VaultErrorBoundary>
  );
}
