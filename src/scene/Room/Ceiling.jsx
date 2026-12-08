'use client';

import { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getCedarWoodTexture } from '@/lib/createArchitecturalTextures';

export function Ceiling() {
  const { room, skylight, colors, materials } = SCENE_CONFIG;
  const cedarMap = useMemo(() => getCedarWoodTexture(4, 1), []);

  const t = room.wallThickness;
  const centralWidth = room.patioHalfWidth * 2 + t * 2;
  const centralNorthZ = -room.halfDepth - t;
  const centralSouthZ = room.patioHalfDepth + t;
  const centralDepth = centralSouthZ - centralNorthZ; // 18.52
  const centralMidZ = (centralNorthZ + centralSouthZ) / 2; // -3.1

  const highSlabY = room.height + room.ceilingThickness / 2;
  const wingSlabY = room.wingHeight + room.ceilingThickness / 2;

  // Skylight centered at (0, 0) in Patio
  const northSlabDepth = -skylight.depth / 2 - centralNorthZ;
  const southSlabDepth = centralSouthZ - skylight.depth / 2;
  const sideSlabWidth = (centralWidth - skylight.width) / 2;

  const wingSpanX = room.halfWidth - room.patioHalfWidth + t;
  const wingCenterX = room.patioHalfWidth + (room.halfWidth - room.patioHalfWidth) / 2;
  const wingSpanZ = room.patioHalfDepth * 2 + t * 2;

  const salonDepth = room.halfDepth - room.patioHalfDepth + t;
  const salonCenterZ = room.patioHalfDepth + (room.halfDepth - room.patioHalfDepth) / 2;

  const louverZList = useMemo(() => {
    const step = skylight.depth / (skylight.louverCount + 1);
    return Array.from(
      { length: skylight.louverCount },
      (_, idx) => -skylight.depth / 2 + step * (idx + 1)
    );
  }, [skylight.depth, skylight.louverCount]);

  const salonBeamZList = [6.8, 8.0, 9.2, 10.4, 11.4];

  return (
    <group>
      <RigidBody type="fixed" friction={0} restitution={0}>
        {/* Double-Height Coffered Roof Over Central Patio & North Stair Hall */}
        <mesh
          position={[0, highSlabY, centralNorthZ + northSlabDepth / 2]}
        >
          <boxGeometry
            args={[centralWidth, room.ceilingThickness, northSlabDepth]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>

        <mesh
          position={[0, highSlabY, centralSouthZ - southSlabDepth / 2]}
        >
          <boxGeometry
            args={[centralWidth, room.ceilingThickness, southSlabDepth]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>

        <mesh
          position={[
            -(skylight.width / 2 + sideSlabWidth / 2),
            highSlabY,
            0,
          ]}
        >
          <boxGeometry
            args={[sideSlabWidth, room.ceilingThickness, skylight.depth]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>

        <mesh
          position={[skylight.width / 2 + sideSlabWidth / 2, highSlabY, 0]}
        >
          <boxGeometry
            args={[sideSlabWidth, room.ceilingThickness, skylight.depth]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>

        {/* Clear Glass Skylight Cap Letting Real Sky Show Through */}
        <mesh
          position={[
            0,
            room.height + skylight.wellHeight + skylight.glassThickness / 2,
            0,
          ]}
        >
          <boxGeometry
            args={[
              skylight.width + 0.3,
              skylight.glassThickness,
              skylight.depth + 0.3,
            ]}
          />
          <meshStandardMaterial
            color={colors.skylightGlass}
            transparent
            opacity={0.22}
            roughness={0.1}
          />
        </mesh>

        {/* Lower Wing Ceilings: West Gallery, East Gallery, South Moroccan Salon */}
        <mesh position={[-wingCenterX, wingSlabY, 0]}>
          <boxGeometry
            args={[wingSpanX, room.ceilingThickness, wingSpanZ]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>
        <mesh position={[wingCenterX, wingSlabY, 0]}>
          <boxGeometry
            args={[wingSpanX, room.ceilingThickness, wingSpanZ]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>
        <mesh position={[0, wingSlabY, salonCenterZ]}>
          <boxGeometry
            args={[centralWidth, room.ceilingThickness, salonDepth]}
          />
          <meshStandardMaterial
            color={colors.ceiling}
            roughness={materials.wallRoughness}
          />
        </mesh>
      </RigidBody>

      {/* Carved Cedar Skylight Collar & Louver Beams */}
      {louverZList.map((zPos) => (
        <mesh
          key={zPos}
          position={[0, room.height + skylight.louverHeight / 2, zPos]}
          castShadow
        >
          <boxGeometry
            args={[
              skylight.width - 0.04,
              skylight.louverHeight,
              skylight.louverThickness,
            ]}
          />
          <meshStandardMaterial
            map={cedarMap || null}
            color={colors.cedarWood}
            roughness={materials.woodRoughness}
          />
        </mesh>
      ))}

      {/* Exposed Moroccan Cedar Timber Ceiling Beams in the Sdader Salon */}
      {salonBeamZList.map((zPos) => (
        <mesh
          key={`beam-${zPos}`}
          position={[0, room.wingHeight - 0.11, zPos]}
          castShadow
        >
          <boxGeometry args={[room.patioHalfWidth * 2 - 0.1, 0.2, 0.16]} />
          <meshStandardMaterial
            map={cedarMap || null}
            color={colors.cedarWood}
            roughness={materials.woodRoughness}
          />
        </mesh>
      ))}

      {/* Subtle Perimeter Cedar Cornice Trim in Double-Height Hall */}
      <mesh position={[0, room.height - 0.08, centralMidZ]}>
        <boxGeometry
          args={[room.patioHalfWidth * 2 - 0.02, 0.12, centralDepth - 0.8]}
        />
        <meshStandardMaterial
          color={colors.cedarWood}
          wireframe={false}
          visible={false}
        />
      </mesh>
    </group>
  );
}
