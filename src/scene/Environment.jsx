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
        azimuth={0.22}
        mieCoefficient={0.004}
        mieDirectionalG={0.82}
        rayleigh={1.4}
        turbidity={6.5}
      />
    </>
  );
}
