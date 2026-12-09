'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ABOUT_EXHIBIT } from '@/data/projects';
import {
  registerExhibitMesh,
  unregisterExhibitMesh,
} from '@/hooks/useFocusRaycast';
import {
  getOakFloorMaps,
  getTadelaktPlasterMaps,
} from '@/lib/createArchitecturalTextures';
import { createPlaceholderTexture } from '@/lib/createPlaceholderTexture';
import { useGameStore } from '@/store/useGameStore';

export function CenterDesk() {
  const { desk, colors } = SCENE_CONFIG;
  const isFocused = useGameStore((s) => s.focusedId === ABOUT_EXHIBIT.id);

  const hitMeshRef = useRef(null);
  const trimMaterialRef = useRef(null);
  const oakMaps = useMemo(() => getOakFloorMaps(2, 1), []);
  const plasterMaps = useMemo(() => getTadelaktPlasterMaps(2, 1), []);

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
        {/* Brushed Bronze Recessed Shadow Plinth */}
        <mesh position={[0, desk.plinthHeight / 2, 0]} receiveShadow castShadow>
          <boxGeometry
            args={[desk.pedestalWidth - 0.12, desk.plinthHeight, desk.pedestalDepth - 0.12]}
          />
          <meshStandardMaterial
            color="#2b241e"
            metalness={0.65}
            roughness={0.32}
          />
        </mesh>

        {/* Rounded Sculpted Tadelakt Studio Island */}
        <RoundedBox
          ref={hitMeshRef}
          args={[desk.pedestalWidth, desk.pedestalHeight, desk.pedestalDepth]}
          radius={0.045}
          smoothness={1}
          position={[0, desk.plinthHeight + desk.pedestalHeight / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={plasterMaps.map || null}
            bumpMap={plasterMaps.bumpMap || null}
            bumpScale={0.014}
            color={colors.deskBody}
            roughness={0.55}
          />
        </RoundedBox>

        {/* Beveled Solid Walnut Overhanging Tabletop */}
        <RoundedBox
          args={[
            desk.pedestalWidth + 0.16,
            desk.topSlabThickness,
            desk.pedestalDepth + 0.14,
          ]}
          radius={0.022}
          smoothness={1}
          position={[0, topY + desk.topSlabThickness / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={oakMaps.map || null}
            bumpMap={oakMaps.bumpMap || null}
            bumpScale={0.008}
            color="#6e472b"
            roughness={0.28}
            envMapIntensity={1.0}
          />
        </RoundedBox>
      </RigidBody>

      {/* Architect's Brushed Brass Dome Desk Lamp */}
      <group position={[-0.64, topY + desk.topSlabThickness, -0.18]}>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.04, 14]} />
          <meshStandardMaterial
            color={colors.brass}
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.016, 0.016, 0.32, 10]} />
          <meshStandardMaterial
            color={colors.brass}
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
        <mesh position={[0, 0.34, 0]}>
          <sphereGeometry
            args={[0.16, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]}
          />
          <meshStandardMaterial
            color={colors.brass}
            emissive="#ffd494"
            emissiveIntensity={0.4}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Glazed Moroccan Ceramic Vessel */}
      <mesh position={[0.66, topY + desk.topSlabThickness + 0.13, -0.2]}>
        <cylinderGeometry args={[0.055, 0.095, 0.25, 14]} />
        <meshStandardMaterial
          color={colors.zelligeEmerald}
          roughness={0.14}
          metalness={0.12}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Angled Interactive Curator Dossier Placard */}
      <group
        position={[-0.02, placardY + 0.025, 0.08]}
        rotation={[desk.placardTilt, 0, 0]}
      >
        <mesh castShadow>
          <boxGeometry
            args={[desk.placardWidth, desk.placardHeight, desk.placardDepth]}
          />
          <meshStandardMaterial
            ref={trimMaterialRef}
            color={isFocused ? colors.accentBlue : '#2a221c'}
            emissive={colors.accentBlue}
            emissiveIntensity={0}
            roughness={0.32}
            metalness={0.25}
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
