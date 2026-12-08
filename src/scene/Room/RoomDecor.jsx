'use client';

import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';

function PottedOlivePlanter({ position }) {
  const { colors } = SCENE_CONFIG;
  return (
    <group position={position}>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.22, 0.56, 16]} />
        <meshStandardMaterial color={colors.terracotta} roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.06, 0.85, 8]} />
        <meshStandardMaterial color={colors.cedarDark} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.48, 0]} castShadow>
        <sphereGeometry args={[0.46, 12, 10]} />
        <meshStandardMaterial color={colors.oliveFoliage} roughness={0.86} />
      </mesh>
      <mesh position={[0.2, 1.66, 0.14]} castShadow>
        <sphereGeometry args={[0.3, 10, 8]} />
        <meshStandardMaterial color="#6e885b" roughness={0.86} />
      </mesh>
    </group>
  );
}

function CedarBookcase({ position, rotation = [0, 0, 0] }) {
  const { colors } = SCENE_CONFIG;
  const bookColors = [
    colors.accentBlue,
    '#e8dfcf',
    colors.accentEmerald,
    colors.terracotta,
    '#d4af63',
  ];

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 2.5, 0.42]} />
        <meshStandardMaterial color={colors.cedarWood} roughness={0.52} />
      </mesh>
      {[0.55, 1.1, 1.65, 2.15].map((sy, sIdx) => (
        <group key={sy}>
          <mesh position={[0, sy, 0.03]}>
            <boxGeometry args={[1.94, 0.04, 0.38]} />
            <meshStandardMaterial color={colors.cedarDark} roughness={0.5} />
          </mesh>
          {Array.from({ length: 7 }, (_, bIdx) => (
            <mesh
              key={bIdx}
              position={[-0.72 + bIdx * 0.24, sy + 0.17, 0.05]}
              castShadow
            >
              <boxGeometry args={[0.16, 0.28 - (bIdx % 3) * 0.03, 0.24]} />
              <meshStandardMaterial
                color={bookColors[(sIdx + bIdx) % bookColors.length]}
                roughness={0.7}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function BrassWallSconce({ position, rotation = [0, 0, 0] }) {
  const { colors } = SCENE_CONFIG;
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[0.12, 0.34, 0.08]} />
        <meshStandardMaterial
          color={colors.brass}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0, 0.05, 0.06]}>
        <cylinderGeometry args={[0.07, 0.09, 0.22, 12]} />
        <meshStandardMaterial
          color="#fff7e2"
          emissive="#ffca7a"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

export function RoomDecor() {
  const { colors } = SCENE_CONFIG;

  return (
    <group>
      <RigidBody type="fixed" colliders={false} friction={0.1}>
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[-4.85, 0.7, 4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[4.85, 0.7, 4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[-4.85, 0.7, -4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[4.85, 0.7, -4.95]} />
        <CuboidCollider args={[0.24, 1.25, 1.05]} position={[6.05, 1.25, 0]} />
        <CuboidCollider args={[0.32, 0.45, 1.2]} position={[-6.12, 0.45, 0]} />
        <CuboidCollider args={[1.05, 1.25, 0.24]} position={[2.2, 1.25, -11.65]} />
      </RigidBody>

      <PottedOlivePlanter position={[-4.85, 0, 4.95]} />
      <PottedOlivePlanter position={[4.85, 0, 4.95]} />
      <PottedOlivePlanter position={[-4.85, 0, -4.95]} />
      <PottedOlivePlanter position={[4.85, 0, -4.95]} />

      <CedarBookcase position={[6.05, 0, 0]} rotation={[0, Math.PI / 2, 0]} />

      <group position={[-6.12, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.76, 0.56]} />
          <meshStandardMaterial color={colors.cedarWood} roughness={0.48} />
        </mesh>
        <mesh position={[0, 0.83, 0]} castShadow>
          <boxGeometry args={[2.38, 0.06, 0.62]} />
          <meshStandardMaterial color={colors.deskBody} roughness={0.4} />
        </mesh>
        <mesh position={[-0.55, 1.04, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.15, 0.36, 16]} />
          <meshStandardMaterial color={colors.terracotta} roughness={0.65} />
        </mesh>
        <mesh position={[0.48, 0.98, 0]} castShadow>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial
            color={colors.brass}
            metalness={0.78}
            roughness={0.24}
          />
        </mesh>
      </group>

      <CedarBookcase position={[2.2, 0, -11.65]} />

      <BrassWallSconce
        position={[-5.38, 2.35, 0]}
        rotation={[0, Math.PI / 2, 0]}
      />
      <BrassWallSconce
        position={[5.38, 2.35, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      />
      <BrassWallSconce
        position={[-3.75, 2.35, 5.58]}
        rotation={[0, Math.PI, 0]}
      />
      <BrassWallSconce
        position={[3.75, 2.35, 5.58]}
        rotation={[0, Math.PI, 0]}
      />
    </group>
  );
}
