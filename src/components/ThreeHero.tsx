import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense } from "react";

// 3D Living Room Model Component - Now empty to show only background
function LivingRoomModel() {
  // Return empty group to show only the background
  return <group></group>;
}

export default function ThreeHero() {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 relative">
      <Canvas shadows camera={{ position: [0, 0, 6], fov: 45 }}>
        {/* 360-degree environment */}
        <Environment files="/images/living room alankar.png" />
        
        {/* Enhanced lighting setup */}
        <ambientLight intensity={0.6} />
        <directionalLight 
          position={[5, 8, 5]} 
          intensity={1.2} 
          castShadow 
          shadow-mapSize={2048}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
        <pointLight position={[-5, 3, 2]} intensity={0.8} color="#ffffff" />
        <pointLight position={[5, 3, 2]} intensity={0.8} color="#f8fafc" />
        <pointLight position={[0, 5, 0]} intensity={0.6} color="#e11b22" />
        
        {/* Ground plane with transparency */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#f8fafc" transparent opacity={0.2} />
        </mesh>
        
        <Suspense fallback={
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2, 2, 2]} />
            <meshStandardMaterial color="#e11b22" />
          </mesh>
        }>
          <LivingRoomModel />
        </Suspense>
        
        <OrbitControls 
          enablePan={false} 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 4}
          enableDamping
          dampingFactor={0.05}
        />
      </Canvas>
      
      {/* Loading indicator */}
      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-slate-700">
        3D Experience
      </div>
    </div>
  );
}


