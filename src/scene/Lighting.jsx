'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

export function Lighting() {
  const { lighting, colors } = SCENE_CONFIG;

  return (
    <>
      <ambientLight intensity={0.68} color={colors.skyLightColor} />

      <hemisphereLight
        skyColor="#fffaf0"
        groundColor="#d6c0a3"
        intensity={0.85}
      />

      {/* Golden-Hour Architectural Sun Streaming Through Windows & Skylight */}
      <directionalLight
        position={lighting.directionalPosition}
        intensity={2.45}
        color="#fff1d6"
        castShadow
        shadow-mapSize-width={lighting.shadowMapSize}
        shadow-mapSize-height={lighting.shadowMapSize}
        shadow-camera-near={lighting.shadowCameraNear}
        shadow-camera-far={lighting.shadowCameraFar}
        shadow-camera-left={-lighting.shadowCameraBounds}
        shadow-camera-right={lighting.shadowCameraBounds}
        shadow-camera-top={lighting.shadowCameraBounds}
        shadow-camera-bottom={-lighting.shadowCameraBounds}
        shadow-bias={lighting.shadowBias}
        shadow-normalBias={0.02}
      />

      {/* Double-Height Atrium Sputnik Chandelier Warm Specular Light */}
      <pointLight
        position={[0.4, 4.8, 0.2]}
        intensity={1.4}
        color="#ffe3b3"
        distance={20}
        decay={1.3}
      />

      {/* Moroccan Salon Warm Interior Glow */}
      <pointLight
        position={lighting.salonWarmPosition}
        intensity={1.15}
        color="#ffe0b2"
        distance={15}
        decay={1.4}
      />

      {/* Mezzanine & Kitchenette Warm Accent Fill */}
      <pointLight
        position={[1.8, 2.3, -9.2]}
        intensity={0.9}
        color="#ffe6be"
        distance={12}
        decay={1.5}
      />
    </>
  );
}
