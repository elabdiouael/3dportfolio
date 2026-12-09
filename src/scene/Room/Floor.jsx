'use client';

import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getOakFloorMaps,
  getTravertineMaps,
  getZelligeMaps,
} from '@/lib/createArchitecturalTextures';
import { getVintageRugMaps } from '@/lib/createTextileTextures';

export function Floor() {
  const { room, skylight, salon } = SCENE_CONFIG;

  const oakMaps = useMemo(() => getOakFloorMaps(5, 9), []);
  const travertineMaps = useMemo(() => getTravertineMaps(5, 5), []);
  const zelligeMaps = useMemo(() => getZelligeMaps(8, 1), []);
  const rugMaps = useMemo(() => getVintageRugMaps(), []);

  const totalWidth = room.width + room.wallThickness * 2;
  const totalDepth = room.depth + room.wallThickness * 2;
  const inlayStrip = 0.24;
  const inlayH = 0.006;

  return (
    <group>
      {/* Continuous Wide-Plank European White Oak Floor Across Residence */}
      <RigidBody type="fixed" friction={1.0} restitution={0}>
        <mesh position={[0, -room.floorThickness / 2, 0]} receiveShadow>
          <boxGeometry args={[totalWidth, room.floorThickness, totalDepth]} />
          <meshStandardMaterial
            map={oakMaps.map || null}
            bumpMap={oakMaps.bumpMap || null}
            bumpScale={0.012}
            color="#cbb292"
            roughness={0.34}
            metalness={0.04}
            envMapIntensity={0.9}
          />
        </mesh>
      </RigidBody>

      {/* Large-Format Honed Travertine Stone Court in Central Sunlit Atrium */}
      <mesh position={[0, 0.003, -0.4]} receiveShadow>
        <boxGeometry args={[9.4, 0.006, 10.2]} />
        <meshStandardMaterial
          map={travertineMaps.map || null}
          color="#eadfce"
          roughness={0.3}
          metalness={0.03}
          envMapIntensity={0.85}
        />
      </mesh>

      {/* Hand-Cut Glossy Moroccan Zellige Mosaic Courtyard Ribbon */}
      <group position={[0, inlayH / 2 + 0.004, 0]}>
        <mesh position={[-skylight.width / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[inlayStrip, inlayH, skylight.depth]} />
          <meshStandardMaterial
            map={zelligeMaps.map || null}
            bumpMap={zelligeMaps.bumpMap || null}
            bumpScale={0.015}
            roughness={0.14}
            metalness={0.1}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh position={[skylight.width / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[inlayStrip, inlayH, skylight.depth]} />
          <meshStandardMaterial
            map={zelligeMaps.map || null}
            bumpMap={zelligeMaps.bumpMap || null}
            bumpScale={0.015}
            roughness={0.14}
            metalness={0.1}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh position={[0, 0, -skylight.depth / 2]} receiveShadow>
          <boxGeometry
            args={[skylight.width - inlayStrip, inlayH, inlayStrip]}
          />
          <meshStandardMaterial
            map={zelligeMaps.map || null}
            bumpMap={zelligeMaps.bumpMap || null}
            bumpScale={0.015}
            roughness={0.14}
            metalness={0.1}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh position={[0, 0, skylight.depth / 2]} receiveShadow>
          <boxGeometry
            args={[skylight.width - inlayStrip, inlayH, inlayStrip]}
          />
          <meshStandardMaterial
            map={zelligeMaps.map || null}
            bumpMap={zelligeMaps.bumpMap || null}
            bumpScale={0.015}
            roughness={0.14}
            metalness={0.1}
            envMapIntensity={1.2}
          />
        </mesh>
      </group>

      {/* Vintage Moroccan Medallion Wool Carpet in the Living Salon */}
      <RoundedBox
        args={[salon.rugSize[0], 0.024, salon.rugSize[1]]}
        radius={0.01}
        smoothness={1}
        position={[0, 0.012, salon.centerZ + 0.2]}
        receiveShadow
      >
        <meshStandardMaterial
          map={rugMaps.map || null}
          bumpMap={rugMaps.bumpMap || null}
          bumpScale={0.022}
          roughness={0.92}
        />
      </RoundedBox>
    </group>
  );
}
