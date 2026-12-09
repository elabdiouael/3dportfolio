'use client';

import { Sky } from '@react-three/drei';
import { SCENE_CONFIG } from '@/config/scene.config';

export function Environment() {
  const { colors, fog, lighting } = SCENE_CONFIG;

  return (
    <>
      <color attach="background" args={[colors.background]} />
      <fog attach="fog" args={[colors.fog, fog.near, fog.far]} />

      <Sky
        distance={450}
        sunPosition={lighting.directionalPosition}
        inclination={0.52}
        azimuth={0.24}
        mieCoefficient={0.003}
        mieDirectionalG={0.85}
        rayleigh={1.25}
        turbidity={5.5}
      />
    </>
  );
}
