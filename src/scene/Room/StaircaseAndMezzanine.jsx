'use client';

import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getOakFloorMaps,
  getTadelaktPlasterMaps,
} from '@/lib/createArchitecturalTextures';
import { getKilimPatternMap } from '@/lib/createTextileTextures';

const SHARED_POST_GEO = new THREE.BoxGeometry(0.042, 1, 0.042);
const SHARED_ROD_GEO = new THREE.CylinderGeometry(0.008, 0.008, 1, 6);
const IRON_MAT = new THREE.MeshStandardMaterial({
  color: '#1b1d22',
  metalness: 0.78,
  roughness: 0.28,
});

function HorizontalIronRailing({ length, height, postCount = 5 }) {
  const rodLevels = [0.16, 0.31, 0.46, 0.61, 0.76, 0.9];
  const step = length / (postCount - 1);

  return (
    <group>
      {Array.from({ length: postCount }, (_, idx) => (
        <mesh
          key={idx}
          position={[-length / 2 + idx * step, height / 2, 0]}
          scale={[1, height, 1]}
          geometry={SHARED_POST_GEO}
          material={IRON_MAT}
        />
      ))}

      {rodLevels.map((ry) => (
        <mesh
          key={ry}
          position={[0, ry, 0]}
          rotation={[0, 0, Math.PI / 2]}
          scale={[1, length, 1]}
          geometry={SHARED_ROD_GEO}
          material={IRON_MAT}
        />
      ))}

      <mesh position={[0, height + 0.015, 0]} material={IRON_MAT}>
        <boxGeometry args={[length + 0.06, 0.048, 0.072]} />
      </mesh>
    </group>
  );
}

export function StaircaseAndMezzanine() {
  const { mezzanine, room, colors } = SCENE_CONFIG;
  const oakMaps = useMemo(() => getOakFloorMaps(3, 3), []);
  const plasterMaps = useMemo(() => getTadelaktPlasterMaps(1, 3), []);
  const kilimMap = useMemo(() => getKilimPatternMap(), []);

  const {
    floorY,
    slabThickness,
    deckMinX,
    deckMaxX,
    deckMinZ,
    deckMaxZ,
    landingMinX,
    landingMaxX,
    landingMinZ,
    landingMaxZ,
    railHeight,
    stairMinX,
    stairMaxX,
    stairStartZ,
    stairEndZ,
    stepCount,
  } = mezzanine;

  const stairWidth = stairMaxX - stairMinX;
  const stairCenterX = (stairMinX + stairMaxX) / 2;
  const runLength = Math.abs(stairEndZ - stairStartZ);
  const stepRise = floorY / stepCount;
  const stepDepth = runLength / stepCount;

  const rampHypotenuse = Math.hypot(runLength, floorY);
  const rampPitch = Math.atan2(floorY, runLength);
  const rampMidZ = (stairStartZ + stairEndZ) / 2;
  const rampMidY = floorY / 2 - 0.05;

  const deckW = deckMaxX - deckMinX;
  const deckD = deckMaxZ - deckMinZ;
  const deckCX = (deckMinX + deckMaxX) / 2;
  const deckCZ = (deckMinZ + deckMaxZ) / 2;

  const landW = landingMaxX - landingMinX;
  const landD = landingMaxZ - landingMinZ;
  const landCX = (landingMinX + landingMaxX) / 2;
  const landCZ = (landingMinZ + landingMaxZ) / 2;

  const slabCenterY = floorY - slabThickness / 2;
  const stairwellEdgeD = deckMaxZ - landingMaxZ;
  const stairwellEdgeCZ = (deckMaxZ + landingMaxZ) / 2;

  const sharedTreadGeo = useMemo(
    () => new THREE.BoxGeometry(stairWidth, 0.075, stepDepth + 0.045),
    [stairWidth, stepDepth]
  );

  return (
    <group>
      <RigidBody type="fixed" colliders={false} friction={1.1} restitution={0}>
        <CuboidCollider
          args={[stairWidth / 2, 0.08, rampHypotenuse / 2]}
          position={[stairCenterX, rampMidY, rampMidZ]}
          rotation={[rampPitch, 0, 0]}
          friction={1.2}
        />
        <CuboidCollider
          args={[deckW / 2, slabThickness / 2, deckD / 2]}
          position={[deckCX, slabCenterY, deckCZ]}
          friction={1.0}
        />
        <CuboidCollider
          args={[landW / 2, slabThickness / 2, landD / 2]}
          position={[landCX, slabCenterY, landCZ]}
          friction={1.0}
        />
        <CuboidCollider
          args={[deckW / 2, railHeight / 2, 0.06]}
          position={[deckCX, floorY + railHeight / 2, deckMaxZ]}
          friction={0}
        />
        <CuboidCollider
          args={[0.06, railHeight / 2, stairwellEdgeD / 2]}
          position={[deckMinX, floorY + railHeight / 2, stairwellEdgeCZ]}
          friction={0}
        />
        <CuboidCollider
          args={[0.06, (floorY + railHeight) / 2, runLength / 2]}
          position={[stairMaxX + 0.05, (floorY + railHeight) / 2, rampMidZ]}
          friction={0}
        />
        <CuboidCollider
          args={[0.24, room.height / 2, 0.24]}
          position={[deckMinX, room.height / 2, deckMaxZ]}
          friction={0}
        />
      </RigidBody>

      {/* Twin Matte-Black Structural Steel Stair Stringer Beams */}
      {[-0.55, 0.55].map((offsetX) => (
        <mesh
          key={offsetX}
          position={[stairCenterX + offsetX, floorY / 2 - 0.11, rampMidZ]}
          rotation={[rampPitch, 0, 0]}
          material={IRON_MAT}
          castShadow
        >
          <boxGeometry args={[0.08, 0.16, rampHypotenuse + 0.25]} />
        </mesh>
      ))}

      {/* 16 Open-Riser Floating Thick White-Oak Treads Sharing One Geometry */}
      {Array.from({ length: stepCount }, (_, idx) => {
        const y = (idx + 1) * stepRise - 0.035;
        const z = stairStartZ - (idx + 0.5) * stepDepth;
        return (
          <mesh
            key={idx}
            geometry={sharedTreadGeo}
            position={[stairCenterX, y, z]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              map={oakMaps.map || null}
              bumpMap={oakMaps.bumpMap || null}
              bumpScale={0.01}
              color="#c8ad88"
              roughness={0.35}
            />
          </mesh>
        );
      })}

      {/* Sloped Matte-Black Steel Stair Handrail & Cable Posts */}
      <group
        position={[stairMaxX + 0.03, floorY / 2, rampMidZ]}
        rotation={[rampPitch, 0, 0]}
      >
        <HorizontalIronRailing
          length={rampHypotenuse}
          height={0.96}
          postCount={5}
        />
      </group>

      {/* Monumental Floor-to-Ceiling Mottled Tadelakt Column Pier */}
      <mesh
        position={[deckMinX, room.height / 2, deckMaxZ]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.48, room.height, 0.48]} />
        <meshStandardMaterial
          map={plasterMaps.map || null}
          bumpMap={plasterMaps.bumpMap || null}
          bumpScale={0.016}
          color={colors.wall}
          roughness={0.76}
        />
      </mesh>

      {/* Mezzanine Deck & Landing Architectural Slabs + Oak Flooring */}
      <mesh position={[deckCX, slabCenterY, deckCZ]} castShadow receiveShadow>
        <boxGeometry args={[deckW, slabThickness, deckD]} />
        <meshStandardMaterial color={colors.wall} roughness={0.82} />
      </mesh>
      <mesh position={[deckCX, floorY + 0.005, deckCZ]} receiveShadow>
        <boxGeometry args={[deckW - 0.04, 0.012, deckD - 0.04]} />
        <meshStandardMaterial
          map={oakMaps.map || null}
          bumpMap={oakMaps.bumpMap || null}
          bumpScale={0.01}
          color="#c8ad88"
          roughness={0.35}
        />
      </mesh>

      <mesh position={[landCX, slabCenterY, landCZ]} receiveShadow>
        <boxGeometry args={[landW, slabThickness, landD]} />
        <meshStandardMaterial color={colors.wall} roughness={0.82} />
      </mesh>
      <mesh position={[landCX, floorY + 0.005, landCZ]} receiveShadow>
        <boxGeometry args={[landW - 0.04, 0.012, landD - 0.04]} />
        <meshStandardMaterial
          map={oakMaps.map || null}
          color="#c8ad88"
          roughness={0.35}
        />
      </mesh>

      {/* Mezzanine South Overlook Horizontal Black Wrought-Iron Railing */}
      <group position={[deckCX + 0.24, floorY, deckMaxZ]}>
        <HorizontalIronRailing
          length={deckW - 0.48}
          height={railHeight}
          postCount={7}
        />
      </group>

      {/* Stairwell Side Horizontal Black Wrought-Iron Railing */}
      <group
        position={[deckMinX, floorY, stairwellEdgeCZ - 0.12]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <HorizontalIronRailing
          length={stairwellEdgeD - 0.24}
          height={railHeight}
          postCount={4}
        />
      </group>

      {/* Recessed LED Soffit Pot-Lights */}
      {[-1.2, 1.4, 4.0].map((lx) => (
        <mesh
          key={lx}
          position={[lx, floorY - slabThickness - 0.006, -8.6]}
        >
          <cylinderGeometry args={[0.075, 0.075, 0.01, 12]} />
          <meshStandardMaterial
            color="#fff9eb"
            emissive="#ffe2ad"
            emissiveIntensity={2.0}
          />
        </mesh>
      ))}

      {/* Upstairs Mezzanine Bouclé Daybed & Woven Kilim Pouf */}
      <RoundedBox
        args={[2.3, 0.38, 0.86]}
        radius={0.07}
        smoothness={1}
        position={[2.6, floorY + 0.2, -10.85]}
      >
        <meshStandardMaterial color="#eae1d2" roughness={0.86} />
      </RoundedBox>
      <RoundedBox
        args={[0.72, 0.34, 0.72]}
        radius={0.12}
        smoothness={1}
        position={[0.3, floorY + 0.17, -9.8]}
        rotation={[0, 0.4, 0]}
      >
        <meshStandardMaterial map={kilimMap || null} roughness={0.88} />
      </RoundedBox>
    </group>
  );
}
