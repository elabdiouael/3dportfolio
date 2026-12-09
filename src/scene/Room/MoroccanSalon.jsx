'use client';

import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getOakFloorMaps } from '@/lib/createArchitecturalTextures';
import {
  getBoucleFabricMaps,
  getKilimPatternMap,
} from '@/lib/createTextileTextures';

const SHARED_PUFF_PILLOW_GEO = new THREE.SphereGeometry(1, 14, 10);
const SHARED_BOLSTER_GEO = new THREE.CapsuleGeometry(0.105, 0.56, 6, 12);

function PlushSeddariSection({
  position,
  rotation = [0, 0, 0],
  length,
  cushionTones,
  boucleMaps,
  oakMaps,
}) {
  const { salon, colors } = SCENE_CONFIG;
  const depth = salon.benchDepth;
  const baseH = 0.16;
  const matH = 0.27;

  const seatSegments = Math.max(2, Math.round(length / 1.45));
  const segW = (length - 0.06) / seatSegments;
  const pillowCount = Math.max(3, Math.floor(length / 0.92));
  const pStep = (length - 0.5) / pillowCount;

  return (
    <group position={position} rotation={rotation}>
      {/* Recessed Shadow Toe-Kick + Warm Walnut/Cedar Plinth */}
      <mesh position={[0, 0.03, -0.04]}>
        <boxGeometry args={[length - 0.12, 0.06, depth - 0.12]} />
        <meshStandardMaterial color="#231710" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.06 + (baseH - 0.04) / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, baseH - 0.04, depth]} />
        <meshStandardMaterial
          map={oakMaps.map || null}
          color="#6b4428"
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0, baseH - 0.018, depth / 2 + 0.004]}>
        <boxGeometry args={[length - 0.08, 0.018, 0.01]} />
        <meshStandardMaterial
          color={colors.brass}
          metalness={0.85}
          roughness={0.22}
        />
      </mesh>

      {/* Upholstered Backboard */}
      <RoundedBox
        args={[length, 0.54, 0.16]}
        radius={0.045}
        smoothness={1}
        position={[0, baseH + 0.27, -depth / 2 + 0.08]}
      >
        <meshStandardMaterial
          map={boucleMaps.map || null}
          bumpMap={boucleMaps.bumpMap || null}
          bumpScale={0.015}
          color="#e8dfd0"
          roughness={0.88}
        />
      </RoundedBox>

      {/* Segmented Rounded Bouclé Seat Cushions (smoothness=1 = 22x lighter!) */}
      {Array.from({ length: seatSegments }, (_, idx) => {
        const sx = -((seatSegments - 1) * segW) / 2 + idx * segW;
        return (
          <RoundedBox
            key={idx}
            args={[segW - 0.025, matH, depth - 0.1]}
            radius={0.065}
            smoothness={1}
            position={[sx, baseH + matH / 2, 0.04]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              map={boucleMaps.map || null}
              bumpMap={boucleMaps.bumpMap || null}
              bumpScale={0.018}
              color="#ece3d4"
              roughness={0.86}
            />
          </RoundedBox>
        );
      })}

      {/* Organic Puffed Stuffed Pillows Sharing Single SphereGeometry */}
      {Array.from({ length: pillowCount }, (_, idx) => {
        const px = -((pillowCount - 1) * pStep) / 2 + idx * pStep;
        const spec = cushionTones[idx % cushionTones.length];
        const yawJitter = ((idx % 3) - 1) * 0.14;
        return (
          <mesh
            key={idx}
            geometry={SHARED_PUFF_PILLOW_GEO}
            position={[px, baseH + matH + 0.17, -depth / 2 + 0.24]}
            rotation={[-0.22, yawJitter, yawJitter * 0.35]}
            scale={[0.28, 0.23, 0.105]}
          >
            <meshStandardMaterial
              map={spec.map || boucleMaps.map || null}
              bumpMap={boucleMaps.bumpMap || null}
              bumpScale={0.016}
              color={spec.color}
              roughness={0.84}
            />
          </mesh>
        );
      })}

      {/* Plush Silk Bolsters (L'Mzaoued) Sharing Single CapsuleGeometry */}
      {[-1, 1].map((dir) => (
        <mesh
          key={dir}
          geometry={SHARED_BOLSTER_GEO}
          position={[dir * (length / 2 - 0.16), baseH + matH + 0.1, 0.06]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <meshStandardMaterial color="#1e3a8a" roughness={0.76} />
        </mesh>
      ))}
    </group>
  );
}

export function MoroccanSalon() {
  const { salon, colors } = SCENE_CONFIG;
  const oakMaps = useMemo(() => getOakFloorMaps(2, 2), []);
  const boucleMaps = useMemo(() => getBoucleFabricMaps(6, 3), []);
  const kilimMap = useMemo(() => getKilimPatternMap(), []);

  const cushionTones = useMemo(
    () => [
      { color: '#1e3a8a', map: null },
      { color: '#efe7d8', map: null },
      { color: '#ffffff', map: kilimMap },
      { color: '#065f46', map: null },
      { color: '#c4633b', map: null },
    ],
    [kilimMap]
  );

  const [tw, th, td] = salon.tableSize;

  return (
    <group>
      <RigidBody type="fixed" colliders={false} friction={0.1} restitution={0}>
        <CuboidCollider args={[4.3, 0.45, 0.53]} position={[0, 0.45, 11.42]} />
        <CuboidCollider
          args={[0.53, 0.45, 1.95]}
          position={[-5.02, 0.45, 8.85]}
        />
        <CuboidCollider
          args={[0.53, 0.45, 1.95]}
          position={[5.02, 0.45, 8.85]}
        />
        <CuboidCollider
          args={[0.5, 0.36, 0.5]}
          position={[-4.95, 0.36, 11.38]}
        />
        <CuboidCollider
          args={[0.5, 0.36, 0.5]}
          position={[4.95, 0.36, 11.38]}
        />
        <CuboidCollider
          args={[tw / 2, th / 2, td / 2]}
          position={[0, th / 2, 9.2]}
        />
      </RigidBody>

      <PlushSeddariSection
        position={[0, 0, 11.42]}
        rotation={[0, Math.PI, 0]}
        length={8.6}
        cushionTones={cushionTones}
        boucleMaps={boucleMaps}
        oakMaps={oakMaps}
      />
      <PlushSeddariSection
        position={[-5.02, 0, 8.85]}
        rotation={[0, Math.PI / 2, 0]}
        length={3.9}
        cushionTones={cushionTones}
        boucleMaps={boucleMaps}
        oakMaps={oakMaps}
      />
      <PlushSeddariSection
        position={[5.02, 0, 8.85]}
        rotation={[0, -Math.PI / 2, 0]}
        length={3.9}
        cushionTones={cushionTones}
        boucleMaps={boucleMaps}
        oakMaps={oakMaps}
      />

      {/* Walnut Corner Consoles + Glowing Moroccan Brass Lanterns */}
      {[-4.95, 4.95].map((cx) => (
        <group key={cx} position={[cx, 0, 11.38]}>
          <mesh position={[0, 0.31, 0]} castShadow>
            <boxGeometry args={[1.0, 0.62, 1.0]} />
            <meshStandardMaterial
              map={oakMaps.map || null}
              color="#5c3a21"
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, 0.82, 0]}>
            <capsuleGeometry args={[0.12, 0.18, 6, 12]} />
            <meshStandardMaterial
              color="#fff3d6"
              emissive="#ffbe66"
              emissiveIntensity={1.4}
              roughness={0.25}
            />
          </mesh>
        </group>
      ))}

      {/* Woven Moroccan Kilim Floor Pouf (ref2.png) */}
      <RoundedBox
        args={[0.76, 0.34, 0.76]}
        radius={0.12}
        smoothness={1}
        position={[-2.15, 0.18, 7.65]}
        rotation={[0, 0.42, 0]}
        castShadow
      >
        <meshStandardMaterial
          map={kilimMap || null}
          bumpMap={boucleMaps.bumpMap || null}
          bumpScale={0.02}
          roughness={0.88}
        />
      </RoundedBox>

      {/* Sculpted Organic Rounded Walnut Coffee Table */}
      <group position={[0, 0, 9.2]}>
        <RoundedBox
          args={[tw, 0.095, td]}
          radius={0.042}
          smoothness={1}
          position={[0, th - 0.045, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={oakMaps.map || null}
            bumpMap={oakMaps.bumpMap || null}
            bumpScale={0.008}
            color="#6b4428"
            roughness={0.28}
            envMapIntensity={1.1}
          />
        </RoundedBox>

        {[-0.58, 0.58].map((lx) => (
          <mesh key={lx} position={[lx, (th - 0.08) / 2, 0]}>
            <cylinderGeometry args={[0.18, 0.24, th - 0.08, 14]} />
            <meshStandardMaterial color="#4e301a" roughness={0.45} />
          </mesh>
        ))}

        {/* Hammered Brass Siniya Tray & Curved Moroccan Berrad Teapot */}
        <group position={[-0.35, th + 0.005, 0.04]}>
          <mesh receiveShadow>
            <cylinderGeometry args={[0.36, 0.34, 0.02, 20]} />
            <meshStandardMaterial
              color={colors.brass}
              metalness={0.9}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[-0.06, 0.11, 0]} scale={[1, 1.18, 1]}>
            <sphereGeometry args={[0.095, 14, 12]} />
            <meshStandardMaterial
              color="#e5c478"
              metalness={0.92}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[0.04, 0.13, 0]} rotation={[0, 0, -0.68]}>
            <cylinderGeometry args={[0.012, 0.022, 0.16, 8]} />
            <meshStandardMaterial
              color="#e5c478"
              metalness={0.92}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[-0.14, 0.13, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.055, 0.01, 8, 14, Math.PI]} />
            <meshStandardMaterial
              color="#e5c478"
              metalness={0.92}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[-0.06, 0.24, 0]}>
            <coneGeometry args={[0.05, 0.075, 12]} />
            <meshStandardMaterial
              color="#e5c478"
              metalness={0.92}
              roughness={0.15}
            />
          </mesh>

          {[
            [0.14, 0.09],
            [0.17, -0.06],
            [0.04, -0.15],
            [0.02, 0.16],
          ].map(([gx, gz], idx) => (
            <mesh key={idx} position={[gx, 0.048, gz]}>
              <cylinderGeometry args={[0.028, 0.023, 0.075, 10]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#d97706' : '#047857'}
                roughness={0.1}
                metalness={0.25}
              />
            </mesh>
          ))}
        </group>

        {/* Open Architectural Art Book & Glowing Amber Candle */}
        <mesh
          position={[0.48, th + 0.018, 0.12]}
          rotation={[0, -0.18, 0]}
        >
          <boxGeometry args={[0.42, 0.032, 0.3]} />
          <meshStandardMaterial color="#f6f2ea" roughness={0.8} />
        </mesh>
        <mesh position={[0.56, th + 0.055, -0.24]}>
          <cylinderGeometry args={[0.042, 0.04, 0.095, 12]} />
          <meshStandardMaterial
            color="#b45309"
            emissive="#ff9e2c"
            emissiveIntensity={0.9}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}
