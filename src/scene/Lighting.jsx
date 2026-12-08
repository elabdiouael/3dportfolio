'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

export function Lighting() {
  const { lighting, colors } = SCENE_CONFIG;

  return (
    <>
      <ambientLight
        intensity={lighting.ambientIntensity}
        color={colors.skyLightColor}
      />

      <hemisphereLight
        skyColor={colors.skyLightColor}
        groundColor={colors.groundBounceColor}
        intensity={lighting.hemisphereIntensity}
      />

      <directionalLight
        position={lighting.directionalPosition}
        intensity={lighting.directionalIntensity}
        color={colors.sunColor}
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
      />

      {/* Central Patio Skylight Daylight Fill */}
      <pointLight
        position={lighting.skylightFillPosition}
        intensity={lighting.skylightFillIntensity}
        color={colors.skyLightColor}
        distance={22}
        decay={1.3}
      />

      {/* Moroccan Salon Warm Lantern Ambience */}
      <pointLight
        position={lighting.salonWarmPosition}
        intensity={lighting.salonWarmIntensity}
        color="#ffe6bd"
        distance={14}
        decay={1.5}
      />
    </>
  );
}
