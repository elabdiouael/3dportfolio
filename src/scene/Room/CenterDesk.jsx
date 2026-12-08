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
import { getCedarWoodTexture } from '@/lib/createArchitecturalTextures';
import { createPlaceholderTexture } from '@/lib/createPlaceholderTexture';
import { useGameStore } from '@/store/useGameStore';

export function CenterDesk() {
  const { desk, colors, materials } = SCENE_CONFIG;
  const isFocused = useGameStore((s) => s.focusedId === ABOUT_EXHIBIT.id);

  const hitMeshRef = useRef(null);
  const trimMaterialRef = useRef(null);
  const cedarMap = useMemo(() => getCedarWoodTexture(2, 1), []);

  const placardTexture = useMemo(
    () =>
      createPlaceholderTexture({
        title: ABOUT_EXHIBIT.title,
        category: ABOUT_EXHIBIT.category,
        year: 'RESIDENCE & STUDIO',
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
        {/* Brass & Travertine Plinth */}
        <mesh position={[0, desk.plinthHeight / 2, 0]} receiveShadow castShadow>
          <boxGeometry
            args={[desk.plinthWidth, desk.plinthHeight, desk.plinthDepth]}
          />
          <meshStandardMaterial color={colors.baseboard} roughness={0.55} />
        </mesh>

        {/* Sculpted Tadelakt & Fluted Cedar Architect's Studio Table */}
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

        {/* Solid Atlas Cedar Countertop */}
        <mesh
          position={[0, topY + desk.topSlabThickness / 2, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[
              desk.pedestalWidth + 0.14,
              desk.topSlabThickness,
              desk.pedestalDepth + 0.12,
            ]}
          />
          <meshStandardMaterial
            map={cedarMap || null}
            color={colors.deskTop}
            roughness={0.4}
          />
        </mesh>
      </RigidBody>

      {/* Architect's Brass Dome Desk Lamp */}
      <group position={[-0.64, topY + desk.topSlabThickness, -0.18]}>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.04, 16]} />
          <meshStandardMaterial
            color={colors.brass}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.32, 10]} />
          <meshStandardMaterial
            color={colors.brass}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.34, 0]} castShadow>
          <sphereGeometry
            args={[0.16, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]}
          />
          <meshStandardMaterial
            color={colors.brass}
            emissive="#ffcf87"
            emissiveIntensity={0.35}
            metalness={0.78}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Handcrafted Ceramic Vessel on Right Side of Desk */}
      <mesh
        position={[0.66, topY + desk.topSlabThickness + 0.12, -0.2]}
        castShadow
      >
        <cylinderGeometry args={[0.06, 0.09, 0.24, 14]} />
        <meshStandardMaterial color={colors.zelligeEmerald} roughness={0.35} />
      </mesh>

      {/* Angled Interactive Curator Dossier Placard */}
      <group
        position={[-0.02, placardY + 0.03, 0.08]}
        rotation={[desk.placardTilt, 0, 0]}
      >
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
