import React, { Suspense } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { Canvas } from '@react-three/fiber/native';

interface DishPreview3DProps {
  modelUrl?: string;
  dishName: string;
  className?: string;
}

function DishModel({ modelUrl }: { modelUrl?: string }) {
  // In a real app, you would load a 3D model here
  // For now, we'll create a simple rotating cube as placeholder
  return (
    <mesh rotation={[0, 0, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#14b8a6" />
    </mesh>
  );
}

function Scene({ modelUrl }: { modelUrl?: string }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <DishModel modelUrl={modelUrl} />
    </>
  );
}

export function DishPreview3D({ 
  modelUrl, 
  dishName, 
  className = '' 
}: DishPreview3DProps) {
  return (
    <View className={`bg-neutral-100 rounded-2xl overflow-hidden ${className}`}>
      <View className="h-48 relative">
        <Canvas>
          <Suspense fallback={null}>
            <Scene modelUrl={modelUrl} />
          </Suspense>
        </Canvas>
        
        {/* Loading overlay */}
        <View className="absolute inset-0 bg-neutral-100 items-center justify-center">
          <ActivityIndicator size="large" color="#14b8a6" />
          <Text className="text-neutral-600 mt-2 font-inter">
            Loading 3D preview...
          </Text>
        </View>
      </View>
      
      <View className="p-4 bg-white">
        <Text className="text-sm text-neutral-600 font-inter">
          3D Preview: {dishName}
        </Text>
        <Text className="text-xs text-neutral-500 mt-1 font-inter">
          Rotate and zoom to explore
        </Text>
      </View>
    </View>
  );
}