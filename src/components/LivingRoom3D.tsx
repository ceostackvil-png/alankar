import { Canvas } from "@react-three/fiber";
import { 
  OrbitControls, 
  useTexture,
  Html,
  useProgress
} from "@react-three/drei";
import { Suspense, useEffect } from "react";
import * as THREE from "three";

// Loading component
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <div className="text-slate-600 font-medium">
          Loading 3D Experience... {Math.round(progress)}%
        </div>
      </div>
    </Html>
  );
}

// Internal component: draws a panorama sphere and loads a JPEG safely
function PanoramaBackground() {
  // Use useTexture hook for simpler texture loading
  const texture = useTexture("/images/living room alankar.png");

  useEffect(() => {
    if (texture) {
      console.log("Texture loaded successfully:", texture);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
    }
  }, [texture]);

  // Render the 360 panorama sphere
  return (
    <mesh scale={[1, 1, -1]}>
      <sphereGeometry args={[500, 32, 32]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
}


export default function LivingRoom3D() {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 relative">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 via-transparent to-green-50/20 pointer-events-none z-10"></div>
      
      <Canvas 
        camera={{ position: [0, 0, 0.1], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={<Loader />}>
          {/* 360 JPEG panorama mapped on a large inverted sphere */}
          <PanoramaBackground />
        </Suspense>
        
        {/* Simple lighting for the panorama */}
        <ambientLight intensity={1} />
        
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          autoRotate 
          autoRotateSpeed={2.5}
          enableDamping
          dampingFactor={0.05}
          minDistance={0.1}
          maxDistance={10}
        />
      </Canvas>
      
    </div>
  );
}
