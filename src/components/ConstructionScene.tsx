import { Component, type ReactNode, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  RoundedBox,
} from '@react-three/drei';
import * as THREE from 'three';

function createStripeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#F16524';
    const stripeWidth = 48;
    for (let x = -128; x < canvas.width + 128; x += stripeWidth * 2) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + stripeWidth, 0);
      ctx.lineTo(x + stripeWidth - 64, canvas.height);
      ctx.lineTo(x - 64, canvas.height);
      ctx.closePath();
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createGearGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const teeth = 10;
  const innerRadius = 0.34;
  const outerRadius = 0.48;
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.68;
    const a4 = a0 + step * 0.78;

    const p0x = Math.cos(a0) * innerRadius;
    const p0y = Math.sin(a0) * innerRadius;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * innerRadius, Math.sin(a1) * innerRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * innerRadius, Math.sin(a4) * innerRadius);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.16, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  geo.center();
  return geo;
}

function TrafficCone({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Base */}
      <RoundedBox args={[0.76, 0.11, 0.76]} radius={0.04} smoothness={4} position={[0, 0.055, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#F16524" roughness={0.35} metalness={0.05} clearcoat={0.4} />
      </RoundedBox>
      {/* Main cone */}
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.08, 0.32, 1.06, 32]} />
        <meshPhysicalMaterial color="#FF6B1A" roughness={0.28} metalness={0.04} clearcoat={0.55} />
      </mesh>
      {/* Lower white reflective band */}
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.195, 0.24, 0.19, 32]} />
        <meshPhysicalMaterial color="#FFFFFF" roughness={0.2} metalness={0.05} clearcoat={0.6} />
      </mesh>
      {/* Upper white reflective band */}
      <mesh position={[0, 0.78, 0]} castShadow>
        <cylinderGeometry args={[0.132, 0.168, 0.15, 32]} />
        <meshPhysicalMaterial color="#FFFFFF" roughness={0.2} metalness={0.05} clearcoat={0.6} />
      </mesh>
      {/* Rounded tip cap */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <sphereGeometry args={[0.08, 24, 16]} />
        <meshPhysicalMaterial color="#FF6B1A" roughness={0.28} clearcoat={0.55} />
      </mesh>
    </group>
  );
}

function HazardBarrier({ position }: { position: [number, number, number] }) {
  const stripeTexture = useMemo(() => createStripeTexture(), []);
  const beaconLeftRef = useRef<THREE.MeshStandardMaterial>(null);
  const beaconRightRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pulse = 0.65 + Math.sin(t * 3.8) * 0.55;
    if (beaconLeftRef.current) beaconLeftRef.current.emissiveIntensity = pulse;
    if (beaconRightRef.current) beaconRightRef.current.emissiveIntensity = 1.2 - pulse * 0.5;
  });

  return (
    <group position={position}>
      {/* Left A-frame legs */}
      <RoundedBox args={[0.1, 1.28, 0.1]} radius={0.03} position={[-0.86, 0.62, -0.14]} rotation={[0.18, 0, 0]} castShadow>
        <meshStandardMaterial color="#2D2A32" roughness={0.45} metalness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.1, 1.28, 0.1]} radius={0.03} position={[-0.86, 0.62, 0.14]} rotation={[-0.18, 0, 0]} castShadow>
        <meshStandardMaterial color="#2D2A32" roughness={0.45} metalness={0.2} />
      </RoundedBox>

      {/* Right A-frame legs */}
      <RoundedBox args={[0.1, 1.28, 0.1]} radius={0.03} position={[0.86, 0.62, -0.14]} rotation={[0.18, 0, 0]} castShadow>
        <meshStandardMaterial color="#2D2A32" roughness={0.45} metalness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.1, 1.28, 0.1]} radius={0.03} position={[0.86, 0.62, 0.14]} rotation={[-0.18, 0, 0]} castShadow>
        <meshStandardMaterial color="#2D2A32" roughness={0.45} metalness={0.2} />
      </RoundedBox>

      {/* Top striped plank */}
      <RoundedBox args={[2.25, 0.34, 0.1]} radius={0.035} smoothness={4} position={[0, 1.0, 0.08]} castShadow receiveShadow>
        <meshStandardMaterial map={stripeTexture} roughness={0.32} metalness={0.05} />
      </RoundedBox>

      {/* Lower striped plank */}
      <RoundedBox args={[2.1, 0.24, 0.09]} radius={0.03} smoothness={4} position={[0, 0.52, 0.12]} castShadow receiveShadow>
        <meshStandardMaterial map={stripeTexture} roughness={0.32} metalness={0.05} />
      </RoundedBox>

      {/* Top warning beacons */}
      {[-0.86, 0.86].map((x, idx) => (
        <group key={x} position={[x, 1.25, 0]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.1, 0.09, 20]} />
            <meshStandardMaterial color="#2D2A32" roughness={0.4} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <sphereGeometry args={[0.085, 20, 16]} />
            <meshStandardMaterial
              ref={idx === 0 ? beaconLeftRef : beaconRightRef}
              color="#FFE066"
              emissive="#FFB703"
              emissiveIntensity={1}
              roughness={0.18}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function HardHat({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[0.08, -0.45, -0.14]}>
      {/* Main dome */}
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.46, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
        <meshPhysicalMaterial color="#FFB82E" roughness={0.2} metalness={0.06} clearcoat={0.85} clearcoatRoughness={0.12} />
      </mesh>
      {/* Brim */}
      <mesh position={[0, 0.02, 0.05]} rotation={[0.06, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.56, 0.065, 36]} />
        <meshPhysicalMaterial color="#FFB82E" roughness={0.22} metalness={0.06} clearcoat={0.85} />
      </mesh>
      {/* Center ridge */}
      <RoundedBox args={[0.13, 0.16, 0.72]} radius={0.05} smoothness={4} position={[0, 0.42, 0]} castShadow>
        <meshPhysicalMaterial color="#FFA71A" roughness={0.2} metalness={0.06} clearcoat={0.85} />
      </RoundedBox>
      {/* Front white logo badge */}
      <RoundedBox args={[0.18, 0.14, 0.05]} radius={0.02} position={[0, 0.22, 0.43]} rotation={[-0.38, 0, 0]}>
        <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
      </RoundedBox>
    </group>
  );
}

function SpinningGear({ position }: { position: [number, number, number] }) {
  const gearRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => createGearGeometry(), []);

  useFrame((_, delta) => {
    if (gearRef.current) {
      gearRef.current.rotation.z -= delta * 0.65;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.25} floatIntensity={0.5}>
      <mesh ref={gearRef} geometry={geometry} position={position} rotation={[0.15, -0.35, 0]} castShadow>
        <meshPhysicalMaterial color="#FFFFFF" roughness={0.22} metalness={0.08} clearcoat={0.6} />
      </mesh>
    </Float>
  );
}

function ConstructionDiorama() {
  const rootRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const targetY = state.pointer.x * 0.28;
    const targetX = -state.pointer.y * 0.14;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, delta * 3);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, delta * 3);
  });

  return (
    <group ref={rootRef} position={[0, -0.38, 0]} scale={0.96}>
      <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.32}>
        {/* Rounded Studio Plinth */}
        <group position={[0, -0.14, 0]}>
          <mesh receiveShadow castShadow>
            <cylinderGeometry args={[1.92, 1.82, 0.26, 64]} />
            <meshPhysicalMaterial color="#FFF9F4" roughness={0.3} metalness={0.02} clearcoat={0.35} />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[1.8, 1.62, 0.08, 64]} />
            <meshStandardMaterial color="#F16524" roughness={0.4} />
          </mesh>
        </group>

        {/* Core 3D Construction Pieces */}
        <HazardBarrier position={[0, 0, -0.34]} />
        <TrafficCone position={[-0.9, 0, 0.52]} />
        <HardHat position={[0.78, 0.05, 0.56]} />
        <SpinningGear position={[1.38, 1.52, -0.45]} />

        {/* Secondary smaller floating blocks */}
        <Float speed={2.6} rotationIntensity={0.6} floatIntensity={0.65}>
          <RoundedBox args={[0.3, 0.3, 0.3]} radius={0.06} position={[-1.48, 1.32, -0.2]} rotation={[0.4, 0.5, 0.2]} castShadow>
            <meshPhysicalMaterial color="#FFFFFF" roughness={0.22} clearcoat={0.5} />
          </RoundedBox>
        </Float>

        <Float speed={2.1} rotationIntensity={0.5} floatIntensity={0.55}>
          <RoundedBox args={[0.22, 0.22, 0.22]} radius={0.05} position={[1.55, 0.68, 0.35]} rotation={[0.2, 0.8, 0.4]} castShadow>
            <meshPhysicalMaterial color="#2D2A32" roughness={0.35} metalness={0.15} />
          </RoundedBox>
        </Float>

        {/* Accent floating glossy spheres */}
        <Float speed={3} floatIntensity={0.7}>
          <mesh position={[-1.18, 1.82, 0.25]} castShadow>
            <sphereGeometry args={[0.1, 24, 24]} />
            <meshPhysicalMaterial color="#FFE066" roughness={0.18} clearcoat={0.8} />
          </mesh>
        </Float>

        <Float speed={2.4} floatIntensity={0.6}>
          <mesh position={[0.45, 1.92, -0.55]} castShadow>
            <sphereGeometry args={[0.075, 24, 24]} />
            <meshPhysicalMaterial color="#FFFFFF" roughness={0.15} clearcoat={0.8} />
          </mesh>
        </Float>
      </Float>

      <ContactShadows
        position={[0, -0.82, 0]}
        opacity={0.34}
        scale={7}
        blur={2.4}
        far={3}
        color="#7A2800"
      />
    </group>
  );
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center w-full h-full">
          <div className="px-6 py-4 rounded-3xl bg-white/20 backdrop-blur-md text-white text-sm font-medium">
            3D preview unavailable in this browser
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function ConstructionScene() {
  return (
    <SceneErrorBoundary>
      <div className="w-full h-full cursor-grab active:cursor-grabbing">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 1.35, 5.4], fov: 38 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight
            position={[5, 8, 6]}
            intensity={1.75}
            castShadow
            shadow-mapSize={[1024, 1024]}
            color="#FFF6EB"
          />
          <directionalLight position={[-5, 4, -4]} intensity={0.75} color="#FFD2A6" />
          <pointLight position={[0, 2.5, 2.5]} intensity={0.65} color="#FFFFFF" />

          <Environment resolution={256}>
            <Lightformer form="circle" intensity={2.2} position={[0, 6, 4]} scale={5} color="#FFFFFF" />
            <Lightformer form="rect" intensity={1.4} position={[-6, 2, 2]} scale={[6, 3, 1]} color="#FFE3C2" />
            <Lightformer form="rect" intensity={1.1} position={[6, -1, 3]} scale={[5, 3, 1]} color="#FFAE66" />
          </Environment>

          <ConstructionDiorama />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            autoRotate
            autoRotateSpeed={0.9}
            minPolarAngle={Math.PI / 3.4}
            maxPolarAngle={Math.PI / 1.95}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
