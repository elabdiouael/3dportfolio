'use client';

import { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useFocusRaycast } from '@/hooks/useFocusRaycast';
import { Environment } from '@/scene/Environment';
import { ExhibitsManager } from '@/scene/Exhibits/ExhibitsManager';
import { Lighting } from '@/scene/Lighting';
import { CameraController } from '@/scene/Player/CameraController';
import { Player } from '@/scene/Player/Player';
import { GalleryRoom } from '@/scene/Room/GalleryRoom';

function FocusRaycastRunner() {
  useFocusRaycast();
  return null;
}

export default function Experience() {
  const playerBodyRef = useRef(null);
  const [maxDpr, setMaxDpr] = useState(SCENE_CONFIG.dpr[1]);
  const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;

  return (
    <Canvas
      shadows="soft"
      dpr={[SCENE_CONFIG.dpr[0], maxDpr]}
      camera={{
        position: [sx, sy + PLAYER_CONFIG.eyeHeightOffset, sz],
        fov: SCENE_CONFIG.cameraFov,
        near: SCENE_CONFIG.cameraNear,
        far: SCENE_CONFIG.cameraFar,
      }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.domElement.setAttribute('data-gallery-canvas', 'true');
      }}
    >
      <PerformanceMonitor
        onIncline={() => setMaxDpr(SCENE_CONFIG.dpr[1])}
        onDecline={() => setMaxDpr(1.25)}
      />
      <AdaptiveDpr pixelated={false} />

      <Environment />
      <Lighting />

      <Suspense fallback={null}>
        <Physics gravity={PLAYER_CONFIG.gravity}>
          <GalleryRoom />
          <ExhibitsManager />
          <Player bodyRef={playerBodyRef} />
        </Physics>

        <CameraController bodyRef={playerBodyRef} />
        <FocusRaycastRunner />
      </Suspense>
    </Canvas>
  );
}
