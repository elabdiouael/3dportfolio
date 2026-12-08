'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

export function Environment() {
  const { colors, fog } = SCENE_CONFIG;

  return (
    <>
      <color attach="background" args={[colors.background]} />
      <fog attach="fog" args={[colors.fog, fog.near, fog.far]} />
    </>
  );
}
