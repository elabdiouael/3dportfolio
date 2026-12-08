'use client';

import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';

export function Walls() {
  const { room, colors, materials } = SCENE_CONFIG;
  const {
    width,
    depth,
    height,
    halfWidth,
    halfDepth,
    wallThickness,
    baseboardHeight,
    baseboardDepth,
  } = room;

  const spanWidth = width + wallThickness * 2;
  const midY = height / 2;
  const trimY = baseboardHeight / 2 + 0.002;

  return (
    <group>
      <RigidBody type="fixed" friction={0} restitution={0}>
        {/* West (Left) Wall */}
        <mesh
          position={[-halfWidth - wallThickness / 2, midY, 0]}
          receiveShadow
        >
          <boxGeometry args={[wallThickness, height, depth]} />
          <meshStandardMaterial
            color={colors.wall}
            roughness={materials.wallRoughness}
          />
        </mesh>

        {/* East (Right) Wall */}
        <mesh
          position={[halfWidth + wallThickness / 2, midY, 0]}
          receiveShadow
        >
          <boxGeometry args={[wallThickness, height, depth]} />
          <meshStandardMaterial
            color={colors.wall}
            roughness={materials.wallRoughness}
          />
        </mesh>

        {/* North (Focal Front) Wall */}
        <mesh
          position={[0, midY, -halfDepth - wallThickness / 2]}
          receiveShadow
        >
          <boxGeometry args={[spanWidth, height, wallThickness]} />
          <meshStandardMaterial
            color={colors.wallNorthAccent}
            roughness={materials.wallRoughness}
          />
        </mesh>

        {/* South (Entrance Rear) Wall */}
        <mesh
          position={[0, midY, halfDepth + wallThickness / 2]}
          receiveShadow
        >
          <boxGeometry args={[spanWidth, height, wallThickness]} />
          <meshStandardMaterial
            color={colors.wall}
            roughness={materials.wallRoughness}
          />
        </mesh>
      </RigidBody>

      {/* Non-overlapping architectural baseboards */}
      <mesh position={[-halfWidth + baseboardDepth / 2, trimY, 0]}>
        <boxGeometry
          args={[baseboardDepth, baseboardHeight, depth - baseboardDepth * 2]}
        />
        <meshStandardMaterial color={colors.baseboard} roughness={0.7} />
      </mesh>
      <mesh position={[halfWidth - baseboardDepth / 2, trimY, 0]}>
        <boxGeometry
          args={[baseboardDepth, baseboardHeight, depth - baseboardDepth * 2]}
        />
        <meshStandardMaterial color={colors.baseboard} roughness={0.7} />
      </mesh>
      <mesh position={[0, trimY, -halfDepth + baseboardDepth / 2]}>
        <boxGeometry
          args={[width - baseboardDepth * 2, baseboardHeight, baseboardDepth]}
        />
        <meshStandardMaterial color={colors.baseboard} roughness={0.7} />
      </mesh>
      <mesh position={[0, trimY, halfDepth - baseboardDepth / 2]}>
        <boxGeometry
          args={[width - baseboardDepth * 2, baseboardHeight, baseboardDepth]}
        />
        <meshStandardMaterial color={colors.baseboard} roughness={0.7} />
      </mesh>
    </group>
  );
}
