import React, { useRef, useMemo, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial, useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';

// Fallback Geometric Knight
const KnightShape = () => {
  const meshRef = useRef();

  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(3, 0);
    s.lineTo(2.5, 1);
    s.lineTo(1.5, 1.5);
    s.quadraticCurveTo(1.5, 4, 3, 5);
    s.lineTo(4, 6);
    s.quadraticCurveTo(4.5, 6.5, 4, 7);
    s.lineTo(2, 7.5);
    s.lineTo(1, 9);
    s.lineTo(0.5, 8);
    s.quadraticCurveTo(-1, 6, -2, 3);
    s.lineTo(-2, 1.5);
    s.lineTo(-3, 1);
    s.lineTo(-3, 0);
    s.lineTo(0, 0);
    return s;
  }, []);

  const extrudeSettings = useMemo(() => ({
    depth: 1.5,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 2,
    bevelSize: 0.3,
    bevelThickness: 0.3,
  }), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(t * 2) * 0.2 - 3;
    }
  });

  return (
    <group position={[0, -1.5, -0.75]}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <extrudeGeometry args={[shape, extrudeSettings]} />
        <MeshDistortMaterial
          color="#050505"
          emissive="#000000"
          roughness={0.1}
          metalness={1}
          distort={0.15}
          speed={2}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
        <mesh position={[0, 0, 0.01]}>
          <extrudeGeometry args={[shape, extrudeSettings]} />
          <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.15} />
        </mesh>
      </mesh>
    </group>
  );
};

// Real 3D GLTF Model Component
const RealKnightModel = () => {
  const { scene } = useGLTF('/knight.glb', true);

  // Scale and position the user's model
  // Note: Sketchfab models often vary wildly in size! 
  // If your downloaded knight is too huge or too small, adjust the 'scale' here:
  return (
    <Center>
      <primitive
        receiveShadow
        castShadow
        object={scene}
        scale={8}
      />
    </Center>
  );
};

// Standard React ErrorBoundary to catch loading/render errors in 3D canvas
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Suppress console crash noise in production
    console.warn("WebGL Model failed to load, falling back to geometric knight.", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const KnightObjectContainer = () => {
  return (
    <ErrorBoundary fallback={<KnightShape />}>
      <Suspense fallback={<KnightShape />}>
        <RealKnightModel />
      </Suspense>
    </ErrorBoundary>
  );
};

export const KnightCanvas = () => {
  return (
    <div className="transparent w-64 h-64 sm:w-72 sm:h-72 lg:w-[470px] lg:h-[470px] cursor-grab active:cursor-grabbing relative z-20">
      <Canvas camera={{ position: [0, 2, 18], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={5} color="#06b6d4" />
        <pointLight position={[-10, -10, -10]} intensity={5} color="#8b5cf6" />
        <pointLight position={[0, 5, 5]} intensity={2} color="#ffffff" />

        {/* Persistent, non-sticky interaction */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={1.5}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />

        <KnightObjectContainer />
      </Canvas>
    </div>
  );
};
