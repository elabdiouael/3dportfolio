'use client';

import { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getBeniOurainRugTexture,
  getCedarWoodTexture,
  getTravertineTexture,
} from '@/lib/createArchitecturalTextures';

export function Floor() {
  const { room, skylight, salon, colors, materials } = SCENE_CONFIG;

  const travertineMap = useMemo(() => getTravertineTexture(11, 12), []);
  const rugMap = useMemo(() => getBeniOurainRugTexture(), []);
  const wingWoodMap = useMemo(() => getCedarWoodTexture(3, 7), []);

  const totalWidth = room.width + room.wallThickness * 2;
  const totalDepth = room.depth + room.wallThickness * 2;
  const inlayStrip = 0.08;
  const inlayH = 0.005;

  return (
    <group>
      {/* Main Honed Travertine Stone Slab Across Entire Residence */}
      <RigidBody type="fixed" friction={1.0} restitution={0}>
        <mesh position={[0, -room.floorThickness / 2, 0]} receiveShadow>
          <boxGeometry args={[totalWidth, room.floorThickness, totalDepth]} />
          <meshStandardMaterial
            map={travertineMap || null}
            color={colors.floor}
            roughness={materials.floorRoughness}
            metalness={materials.floorMetalness}
          />
        </mesh>
      </RigidBody>

      {/* Warm Parquet Inlay Floors Inside West & East Gallery Wings */}
      <mesh position={[-8.3, 0.003, 0]} receiveShadow>
        <boxGeometry args={[4.9, 0.006, 10.8]} />
        <meshStandardMaterial
          map={wingWoodMap || null}
          color={colors.oakLight}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[8.3, 0.003, 0]} receiveShadow>
        <boxGeometry args={[4.9, 0.006, 10.8]} />
        <meshStandardMaterial
          map={wingWoodMap || null}
          color={colors.oakLight}
          roughness={0.5}
        />
      </mesh>

      {/* Central Patio Brass & Zellige Courtyard Border */}
      <group position={[0, inlayH / 2, 0]}>
        <mesh position={[-skylight.width / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[inlayStrip, inlayH, skylight.depth]} />
          <meshStandardMaterial
            color={colors.zelligeEmerald}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[skylight.width / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[inlayStrip, inlayH, skylight.depth]} />
          <meshStandardMaterial
            color={colors.zelligeEmerald}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[0, 0, -skylight.depth / 2]} receiveShadow>
          <boxGeometry
            args={[skylight.width - inlayStrip, inlayH, inlayStrip]}
          />
          <meshStandardMaterial color={colors.floorInlay} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, skylight.depth / 2]} receiveShadow>
          <boxGeometry
            args={[skylight.width - inlayStrip, inlayH, inlayStrip]}
          />
          <meshStandardMaterial color={colors.floorInlay} roughness={0.35} />
        </mesh>
      </group>

      {/* Handwoven Moroccan Beni Ourain Wool Carpet in the Sdader Salon */}
      <mesh position={[0, 0.012, salon.centerZ + 0.25]} receiveShadow>
        <boxGeometry args={[salon.rugSize[0], 0.022, salon.rugSize[1]]} />
        <meshStandardMaterial
          map={rugMap || null}
          color="#f7f2e7"
          roughness={0.92}
        />
      </mesh>
    </group>
  );
}
