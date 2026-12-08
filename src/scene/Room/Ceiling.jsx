'use client';

import { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';

export function Ceiling() {
  const { room, skylight, colors, materials } = SCENE_CONFIG;
  const totalWidth = room.width + room.wallThickness * 2;
  const totalDepth = room.depth + room.wallThickness * 2;

  const sideWingWidth = (totalWidth - skylight.width) / 2;
  const endWingDepth = (totalDepth - skylight.depth) / 2;
  const slabY = room.height + room.ceilingThickness / 2;
  const wellCenterY = room.height + skylight.wellHeight / 2;
  const glassY = room.height + skylight.wellHeight + skylight.glassThickness / 2;

  const louverPositions = useMemo(() => {
    const count = skylight.louverCount;
    const step = skylight.depth / (count + 1);
    return Array.from({ length: count }, (_, idx) => {
      return -skylight.depth / 2 + step * (idx + 1);
    });
  }, [skylight.depth, skylight.louverCount]);

  return (
    <group>
      <RigidBody type="fixed" friction={0} restitution={0}>
        {/* 4 Coffered Slabs Framing Skylight Opening */}
        <mesh
          position={[0, slabY, -(skylight.depth / 2 + endWingDepth / 2)]}
        >
          <boxGeometry args={[totalWidth, room.ceilingThickness, endWingDepth]} />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>

        <mesh position={[0, slabY, skylight.depth / 2 + endWingDepth / 2]}>
          <boxGeometry args={[totalWidth, room.ceilingThickness, endWingDepth]} />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>

        <mesh
          position={[-(skylight.width / 2 + sideWingWidth / 2), slabY, 0]}
        >
          <boxGeometry
            args={[sideWingWidth, room.ceilingThickness, skylight.depth]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>

        <mesh position={[skylight.width / 2 + sideWingWidth / 2, slabY, 0]}>
          <boxGeometry
            args={[sideWingWidth, room.ceilingThickness, skylight.depth]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>

        {/* Luminous Frosted Skylight Cap */}
        <mesh position={[0, glassY, 0]}>
          <boxGeometry
            args={[
              skylight.width + 0.2,
              skylight.glassThickness,
              skylight.depth + 0.2,
            ]}
          />
          <meshStandardMaterial
            color={colors.skylightGlass}
            emissive={colors.skyLightColor}
            emissiveIntensity={0.95}
            roughness={0.2}
          />
        </mesh>
      </RigidBody>

      {/* Architectural Skylight Diffuser Louvers */}
      {louverPositions.map((zPos) => (
        <mesh key={zPos} position={[0, wellCenterY, zPos]} castShadow>
          <boxGeometry
            args={[
              skylight.width - 0.04,
              skylight.louverHeight,
              skylight.louverThickness,
            ]}
          />
          <meshStandardMaterial color={colors.skylightWell} roughness={0.75} />
        </mesh>
      ))}
    </group>
  );
}
