'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ABOUT_EXHIBIT } from '@/data/projects';
import {
  registerExhibitMesh,
  unregisterExhibitMesh,
} from '@/hooks/useFocusRaycast';
import { createPlaceholderTexture } from '@/lib/createPlaceholderTexture';
import { useGameStore } from '@/store/useGameStore';

export function CenterDesk() {
  const { desk, colors, materials } = SCENE_CONFIG;
  const isFocused = useGameStore((s) => s.focusedId === ABOUT_EXHIBIT.id);

  const hitMeshRef = useRef(null);
  const trimMaterialRef = useRef(null);

  const placardTexture = useMemo(
    () =>
      createPlaceholderTexture({
        title: ABOUT_EXHIBIT.title,
        category: ABOUT_EXHIBIT.category,
        year: 'ABOUT & CONTACT',
        techStack: ['CURATOR DOSSIER', 'PRESS E TO CONNECT'],
        accentColor: ABOUT_EXHIBIT.accentColor,
        videoUrl: null,
      }),
    []
  );

  useEffect(() => {
    const mesh = hitMeshRef.current;
    registerExhibitMesh(ABOUT_EXHIBIT.id, mesh);
    return () => {
      unregisterExhibitMesh(ABOUT_EXHIBIT.id, mesh);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (placardTexture) placardTexture.dispose();
    };
  }, [placardTexture]);

  useFrame((_, delta) => {
    const mat = trimMaterialRef.current;
    if (!mat) return;
    const focusedNow = useGameStore.getState().focusedId === ABOUT_EXHIBIT.id;
    const target = focusedNow
      ? INTERACTION_CONFIG.frameEmissiveFocused
      : INTERACTION_CONFIG.frameEmissiveIdle;
    mat.emissiveIntensity = THREE.MathUtils.damp(
      mat.emissiveIntensity,
      target,
      INTERACTION_CONFIG.emissiveLerpSpeed,
      delta
    );
  });

  const topY = desk.plinthHeight + desk.pedestalHeight;
  const placardY = topY + desk.topSlabThickness + desk.placardHeight;

  return (
    <group position={desk.position} rotation={desk.rotation}>
      <RigidBody type="fixed" friction={0} restitution={0}>
        {/* Ground Plinth */}
        <mesh position={[0, desk.plinthHeight / 2, 0]} receiveShadow castShadow>
          <boxGeometry
            args={[desk.plinthWidth, desk.plinthHeight, desk.plinthDepth]}
          />
          <meshStandardMaterial color={colors.baseboard} roughness={0.65} />
        </mesh>

        {/* Main Architectural Pedestal */}
        <mesh
          ref={hitMeshRef}
          position={[0, desk.plinthHeight + desk.pedestalHeight / 2, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[desk.pedestalWidth, desk.pedestalHeight, desk.pedestalDepth]}
          />
          <meshStandardMaterial
            color={colors.deskBody}
            roughness={materials.deskRoughness}
          />
        </mesh>

        {/* Stone Countertop Slab */}
        <mesh
          position={[0, topY + desk.topSlabThickness / 2, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[
              desk.pedestalWidth + 0.08,
              desk.topSlabThickness,
              desk.pedestalDepth + 0.08,
            ]}
          />
          <meshStandardMaterial color={colors.deskTop} roughness={0.42} />
        </mesh>
      </RigidBody>

      {/* Angled Dossier Placard with Emissive Focus Trim */}
      <group position={[0, placardY + 0.03, 0.02]} rotation={[desk.placardTilt, 0, 0]}>
        <mesh castShadow>
          <boxGeometry
            args={[desk.placardWidth, desk.placardHeight, desk.placardDepth]}
          />
          <meshStandardMaterial
            ref={trimMaterialRef}
            color={isFocused ? colors.accentBlue : colors.frameIdle}
            emissive={colors.accentBlue}
            emissiveIntensity={0}
            roughness={0.35}
            metalness={0.2}
          />
        </mesh>

        <mesh
          position={[0, desk.placardHeight / 2 + 0.002, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry
            args={[desk.placardWidth - 0.06, desk.placardDepth - 0.06]}
          />
          <meshBasicMaterial map={placardTexture || null} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
