'use client';

import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';

export function Floor() {
  const { room, skylight, colors, materials } = SCENE_CONFIG;
  const totalWidth = room.width + room.wallThickness * 2;
  const totalDepth = room.depth + room.wallThickness * 2;
  const inlayStrip = 0.06;
  const inlayHeight = 0.004;

  return (
    <group>
      <RigidBody type="fixed" friction={0} restitution={0}>
        <mesh
          position={[0, -room.floorThickness / 2, 0]}
          receiveShadow
        >
          <boxGeometry args={[totalWidth, room.floorThickness, totalDepth]} />
          <meshStandardMaterial
            color={colors.floor}
            roughness={materials.floorRoughness}
            metalness={materials.floorMetalness}
          />
        </mesh>
      </RigidBody>

      {/* Architectural brass/stone inlay framing skylight projection (raised to avoid z-fighting) */}
      <group position={[0, inlayHeight / 2, 0]}>
        <mesh position={[-skylight.width / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[inlayStrip, inlayHeight, skylight.depth]} />
          <meshStandardMaterial color={colors.floorInlay} roughness={0.45} />
        </mesh>
        <mesh position={[skylight.width / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[inlayStrip, inlayHeight, skylight.depth]} />
          <meshStandardMaterial color={colors.floorInlay} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, -skylight.depth / 2]} receiveShadow>
          <boxGeometry
            args={[skylight.width - inlayStrip, inlayHeight, inlayStrip]}
          />
          <meshStandardMaterial color={colors.floorInlay} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, skylight.depth / 2]} receiveShadow>
          <boxGeometry
            args={[skylight.width - inlayStrip, inlayHeight, inlayStrip]}
          />
          <meshStandardMaterial color={colors.floorInlay} roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
}
