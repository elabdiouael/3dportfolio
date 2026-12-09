'use client';

import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getOakFloorMaps,
  getZelligeMaps,
} from '@/lib/createArchitecturalTextures';

function IndoorBotanicalPalm({ position, scale = 1 }) {
  const leafAngles = [0, 0.9, 1.8, 2.7, 3.6, 4.5, 5.4];
  return (
    <group position={position} scale={scale}>
      {/* Ribbed Matte Ceramic Planter + Walnut Stand (inspired by ref2.png) */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.28, 18]} />
        <meshStandardMaterial color="#634127" roughness={0.52} />
      </mesh>
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.21, 0.42, 20]} />
        <meshStandardMaterial color="#3c3a37" roughness={0.68} />
      </mesh>

      {/* Multi-Cane Stems + Fan-Arranged Arching Fronds */}
      {leafAngles.map((ang, idx) => (
        <group key={idx} position={[0, 0.62, 0]} rotation={[0, ang, 0]}>
          <mesh
            position={[0.16, 0.36 + (idx % 2) * 0.12, 0]}
            rotation={[0, 0, -0.32]}
            castShadow
          >
            <cylinderGeometry args={[0.012, 0.018, 0.78, 8]} />
            <meshStandardMaterial color="#4a6339" roughness={0.75} />
          </mesh>
          <mesh
            position={[0.42, 0.72 + (idx % 2) * 0.14, 0]}
            rotation={[0, 0, -0.78]}
            scale={[0.85, 0.05, 0.22]}
            castShadow
          >
            <sphereGeometry args={[0.42, 10, 8]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#4e6b3b' : '#607f4a'}
              roughness={0.76}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BlossomPlinthNiche({ position, rotation = [0, 0, 0], oakMaps }) {
  const petals = [
    [0, 0.44, 0],
    [0.07, 0.41, 0.04],
    [-0.07, 0.42, -0.03],
    [0.04, 0.47, -0.06],
    [-0.05, 0.45, 0.06],
    [0.09, 0.38, -0.04],
  ];

  return (
    <group position={position} rotation={rotation}>
      {/* Warm Oak Architectural Plinth Bench (directly inspired by ref1.png) */}
      <RoundedBox
        args={[1.55, 0.24, 0.56]}
        radius={0.02}
        smoothness={1}
        position={[0, 0.12, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={oakMaps.map || null}
          color="#c89a67"
          roughness={0.38}
        />
      </RoundedBox>

      {/* Dark Tapered Ceramic Vessel + Cluster of White Blossoms (ref1.png) */}
      <group position={[0.32, 0.24, 0]}>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.07, 0.11, 0.28, 14]} />
          <meshStandardMaterial
            color="#2b2623"
            roughness={0.3}
            metalness={0.15}
          />
        </mesh>
        {petals.map(([px, py, pz], idx) => (
          <mesh key={idx} position={[px, py, pz]}>
            <dodecahedronGeometry args={[0.055, 0]} />
            <meshStandardMaterial color="#fbf8ef" roughness={0.75} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function KitchenetteBreakfastBar({ position, oakMaps, zelligeMaps }) {
  return (
    <group position={position}>
      {/* Zellige Backsplash Wall Panel & Backlit Floating Shelves (images.jpg right room!) */}
      <mesh position={[0, 1.35, -1.05]} receiveShadow>
        <boxGeometry args={[3.4, 1.5, 0.04]} />
        <meshStandardMaterial
          map={zelligeMaps.map || null}
          bumpMap={zelligeMaps.bumpMap || null}
          bumpScale={0.015}
          roughness={0.14}
          metalness={0.1}
          envMapIntensity={1.2}
        />
      </mesh>
      {[1.45, 1.92].map((sy) => (
        <mesh key={sy} position={[0, sy, -0.9]}>
          <boxGeometry args={[3.1, 0.05, 0.28]} />
          <meshStandardMaterial
            map={oakMaps.map || null}
            color="#754c2e"
            roughness={0.42}
          />
        </mesh>
      ))}

      {/* Waterfall Travertine & Walnut Island Counter */}
      <RoundedBox
        args={[3.2, 0.96, 0.78]}
        radius={0.025}
        smoothness={1}
        position={[0, 0.48, 0.2]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#efe8dc" roughness={0.42} />
      </RoundedBox>
      <mesh position={[0, 0.99, 0.24]} castShadow>
        <boxGeometry args={[3.32, 0.065, 0.92]} />
        <meshStandardMaterial
          map={oakMaps.map || null}
          color="#805535"
          roughness={0.32}
        />
      </mesh>

      {/* 3 Sculpted Walnut Barstools in Front of Counter (images.jpg!) */}
      {[-0.95, 0, 0.95].map((sx) => (
        <group key={sx} position={[sx, 0, 0.92]}>
          <RoundedBox
            args={[0.42, 0.06, 0.36]}
            radius={0.02}
            smoothness={1}
            position={[0, 0.68, 0]}
          >
            <meshStandardMaterial color="#9c663b" roughness={0.38} />
          </RoundedBox>
          {[
            [-0.15, -0.13],
            [0.15, -0.13],
            [-0.15, 0.13],
            [0.15, 0.13],
          ].map(([lx, lz], lIdx) => (
            <mesh key={lIdx} position={[lx, 0.33, lz]}>
              <cylinderGeometry args={[0.018, 0.014, 0.66, 8]} />
              <meshStandardMaterial color="#6b4428" roughness={0.45} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export function RoomDecor() {
  const oakMaps = useMemo(() => getOakFloorMaps(2, 2), []);
  const zelligeMaps = useMemo(() => getZelligeMaps(5, 2), []);

  return (
    <group>
      <RigidBody type="fixed" colliders={false} friction={0.1}>
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[-4.85, 0.7, 4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[4.85, 0.7, 4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[-4.85, 0.7, -4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[4.85, 0.7, -4.95]} />
        <CuboidCollider args={[1.65, 0.52, 0.75]} position={[2.3, 0.52, -10.5]} />
        <CuboidCollider args={[0.32, 0.25, 0.78]} position={[-6.05, 0.25, 0]} />
        <CuboidCollider args={[0.32, 0.25, 0.78]} position={[6.05, 0.25, 0]} />
      </RigidBody>

      {/* Indoor Multi-Cane Botanical Palms Flanking the Patio Portals */}
      <IndoorBotanicalPalm position={[-4.85, 0, 4.95]} scale={1.05} />
      <IndoorBotanicalPalm position={[4.85, 0, 4.95]} scale={1.05} />
      <IndoorBotanicalPalm position={[-4.85, 0, -4.95]} scale={1.1} />
      <IndoorBotanicalPalm position={[4.85, 0, -4.95]} scale={1.0} />

      {/* Oak Plinths with Dark Ceramic Blossom Vessels (ref1.png) */}
      <BlossomPlinthNiche
        position={[-6.05, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        oakMaps={oakMaps}
      />
      <BlossomPlinthNiche
        position={[6.05, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        oakMaps={oakMaps}
      />

      {/* Open Kitchenette / Mint-Tea Breakfast Bar Under Mezzanine (images.jpg!) */}
      <KitchenetteBreakfastBar
        position={[2.3, 0, -10.75]}
        oakMaps={oakMaps}
        zelligeMaps={zelligeMaps}
      />
    </group>
  );
}
