'use client';

import { useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getCedarWoodTexture,
  getSdaderFabricTexture,
} from '@/lib/createArchitecturalTextures';

function SeddariBench({ position, rotation = [0, 0, 0], length, pillowColors }) {
  const { salon, colors, materials } = SCENE_CONFIG;
  const cedarMap = useMemo(() => getCedarWoodTexture(3, 1), []);
  const fabricMap = useMemo(() => getSdaderFabricTexture(), []);

  const depth = salon.benchDepth;
  const baseH = salon.woodBaseHeight;
  const matH = salon.mattressHeight;
  const pillowCount = Math.max(3, Math.floor(length / 0.92));
  const spacing = (length - 0.5) / pillowCount;

  return (
    <group position={position} rotation={rotation}>
      {/* Carved Cedar Plinth & Brass Accent Strip */}
      <mesh position={[0, baseH / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, baseH, depth]} />
        <meshStandardMaterial
          map={cedarMap || null}
          color={colors.cedarWood}
          roughness={materials.woodRoughness}
        />
      </mesh>
      <mesh position={[0, baseH - 0.03, depth / 2 + 0.006]}>
        <boxGeometry args={[length - 0.08, 0.024, 0.012]} />
        <meshStandardMaterial
          color={colors.brass}
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>

      {/* Upholstered Moroccan Mattress */}
      <mesh position={[0, baseH + matH / 2, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[length - 0.04, matH, depth - 0.04]} />
        <meshStandardMaterial
          map={fabricMap || null}
          color="#243f8f"
          roughness={0.85}
        />
      </mesh>

      {/* Row of Plush Backrest Mkhaddat Cushions */}
      {Array.from({ length: pillowCount }, (_, idx) => {
        const px = -((pillowCount - 1) * spacing) / 2 + idx * spacing;
        const pColor = pillowColors[idx % pillowColors.length];
        return (
          <mesh
            key={idx}
            position={[px, baseH + matH + 0.21, -depth / 2 + 0.19]}
            rotation={[-0.12, 0, 0]}
            castShadow
          >
            <boxGeometry args={[spacing - 0.06, 0.42, 0.22]} />
            <meshStandardMaterial color={pColor} roughness={0.88} />
          </mesh>
        );
      })}

      {/* Cylindrical Bolster Armrests (L'Mzaoued) at Both Ends */}
      {[-1, 1].map((dir) => (
        <mesh
          key={dir}
          position={[
            dir * (length / 2 - 0.16),
            baseH + matH + 0.12,
            0.05,
          ]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.12, 0.12, depth - 0.22, 16]} />
          <meshStandardMaterial color={colors.brass} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

export function MoroccanSalon() {
  const { salon, colors, materials } = SCENE_CONFIG;
  const cedarMap = useMemo(() => getCedarWoodTexture(2, 2), []);

  const cushionPalette = [
    '#f4ede0',
    colors.accentBlue,
    '#e8decb',
    colors.accentEmerald,
    colors.terracotta,
  ];

  const [tw, th, td] = salon.tableSize;

  return (
    <group>
      <RigidBody type="fixed" colliders={false} friction={0.1} restitution={0}>
        <CuboidCollider args={[4.3, 0.45, 0.53]} position={[0, 0.45, 11.42]} />
        <CuboidCollider args={[0.53, 0.45, 1.95]} position={[-5.02, 0.45, 8.85]} />
        <CuboidCollider args={[0.53, 0.45, 1.95]} position={[5.02, 0.45, 8.85]} />
        <CuboidCollider args={[0.54, 0.36, 0.54]} position={[-4.95, 0.36, 11.38]} />
        <CuboidCollider args={[0.54, 0.36, 0.54]} position={[4.95, 0.36, 11.38]} />
        <CuboidCollider args={[tw / 2, th / 2, td / 2]} position={[0, th / 2, 9.25]} />
      </RigidBody>

      {/* South Main Seddari */}
      <SeddariBench
        position={[0, 0, 11.42]}
        rotation={[0, Math.PI, 0]}
        length={8.6}
        pillowColors={cushionPalette}
      />

      {/* West Wing Seddari */}
      <SeddariBench
        position={[-5.02, 0, 8.85]}
        rotation={[0, Math.PI / 2, 0]}
        length={3.9}
        pillowColors={cushionPalette}
      />

      {/* East Wing Seddari */}
      <SeddariBench
        position={[5.02, 0, 8.85]}
        rotation={[0, -Math.PI / 2, 0]}
        length={3.9}
        pillowColors={cushionPalette}
      />

      {/* Corner Cedar Salon Consoles (Coins) with Warm Moroccan Brass Lamps */}
      {[-4.95, 4.95].map((cx) => (
        <group key={cx} position={[cx, 0, 11.38]}>
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.08, 0.68, 1.08]} />
            <meshStandardMaterial
              map={cedarMap || null}
              color={colors.cedarDark}
              roughness={materials.woodRoughness}
            />
          </mesh>
          <mesh position={[0, 0.86, 0]} castShadow>
            <cylinderGeometry args={[0.13, 0.17, 0.34, 8]} />
            <meshStandardMaterial
              color="#fff1d0"
              emissive="#ffb85c"
              emissiveIntensity={1.1}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Central Carved Cedar Mida Coffee Table + Moroccan Tea Service */}
      <group position={[0, 0, 9.25]}>
        <mesh position={[0, th - 0.04, 0]} castShadow receiveShadow>
          <boxGeometry args={[tw, 0.08, td]} />
          <meshStandardMaterial
            map={cedarMap || null}
            color={colors.cedarWood}
            roughness={0.42}
          />
        </mesh>
        <mesh position={[0, (th - 0.08) / 2, 0]} castShadow>
          <boxGeometry args={[tw - 0.38, th - 0.08, td - 0.32]} />
          <meshStandardMaterial color={colors.cedarDark} roughness={0.55} />
        </mesh>

        <mesh position={[0, th + 0.012, 0]} receiveShadow>
          <cylinderGeometry args={[0.38, 0.36, 0.024, 24]} />
          <meshStandardMaterial
            color={colors.brass}
            metalness={0.82}
            roughness={0.22}
          />
        </mesh>

        <mesh position={[-0.08, th + 0.13, 0]} castShadow>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial
            color="#e6c67c"
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
        <mesh position={[-0.08, th + 0.26, 0]}>
          <coneGeometry args={[0.06, 0.09, 12]} />
          <meshStandardMaterial
            color="#e6c67c"
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>

        {[
          [0.14, 0.09],
          [0.18, -0.06],
          [0.05, -0.15],
          [0.03, 0.16],
        ].map(([gx, gz], idx) => (
          <mesh key={idx} position={[gx, th + 0.06, gz]} castShadow>
            <cylinderGeometry args={[0.032, 0.026, 0.08, 12]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#d97706' : '#047857'}
              roughness={0.15}
              metalness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
