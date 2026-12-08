'use client';

import { useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getCedarWoodTexture } from '@/lib/createArchitecturalTextures';

export function StaircaseAndMezzanine() {
  const { mezzanine, colors, materials } = SCENE_CONFIG;
  const cedarMap = useMemo(() => getCedarWoodTexture(4, 4), []);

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

  const stairWidth = stairMaxX - stairMinX; // 1.85
  const stairCenterX = (stairMinX + stairMaxX) / 2; // -4.225
  const runLength = Math.abs(stairEndZ - stairStartZ); // 4.2
  const stepRise = floorY / stepCount;
  const stepDepth = runLength / stepCount;

  // Smooth physics ramp angle & length matching the 16 steps
  const rampHypotenuse = Math.hypot(runLength, floorY);
  const rampPitch = Math.atan2(floorY, runLength);
  const rampMidZ = (stairStartZ + stairEndZ) / 2;
  const rampMidY = floorY / 2 - 0.06;

  const deckW = deckMaxX - deckMinX; // 8.8
  const deckD = deckMaxZ - deckMinZ; // 5.2
  const deckCX = (deckMinX + deckMaxX) / 2; // 1.2
  const deckCZ = (deckMinZ + deckMaxZ) / 2; // -9.4

  const landW = landingMaxX - landingMinX; // 2.4
  const landD = landingMaxZ - landingMinZ; // 2.2
  const landCX = (landingMinX + landingMaxX) / 2; // -4.4
  const landCZ = (landingMinZ + landingMaxZ) / 2; // -10.9

  const slabCenterY = floorY - slabThickness / 2;
  const stairwellEdgeD = deckMaxZ - landingMaxZ; // 3.0
  const stairwellEdgeCZ = (deckMaxZ + landingMaxZ) / 2; // -8.3

  return (
    <group>
      {/* Walkable Physics Colliders: Smooth Stair Ramp, Upper Deck, Landing & Guardrails */}
      <RigidBody type="fixed" colliders={false} friction={1.1} restitution={0}>
        {/* Smooth Inclined Ramp Collider for Effortless Stair Climbing */}
        <CuboidCollider
          args={[stairWidth / 2, 0.08, rampHypotenuse / 2]}
          position={[stairCenterX, rampMidY, rampMidZ]}
          rotation={[rampPitch, 0, 0]}
          friction={1.2}
        />

        {/* Upper Mezzanine Main Deck Collider */}
        <CuboidCollider
          args={[deckW / 2, slabThickness / 2, deckD / 2]}
          position={[deckCX, slabCenterY, deckCZ]}
          friction={1.0}
        />

        {/* Top-of-Stairs Landing Collider */}
        <CuboidCollider
          args={[landW / 2, slabThickness / 2, landD / 2]}
          position={[landCX, slabCenterY, landCZ]}
          friction={1.0}
        />

        {/* South Overlook Balustrade Safety Collider */}
        <CuboidCollider
          args={[deckW / 2, railHeight / 2, 0.06]}
          position={[deckCX, floorY + railHeight / 2, deckMaxZ]}
          friction={0}
        />

        {/* Stairwell Side Balustrade Safety Collider */}
        <CuboidCollider
          args={[0.06, railHeight / 2, stairwellEdgeD / 2]}
          position={[deckMinX, floorY + railHeight / 2, stairwellEdgeCZ]}
          friction={0}
        />

        {/* Stair Flight Inner Stringer Wall Collider */}
        <CuboidCollider
          args={[0.07, (floorY + railHeight) / 2, runLength / 2]}
          position={[stairMaxX + 0.07, (floorY + railHeight) / 2, rampMidZ]}
          friction={0}
        />
      </RigidBody>

      {/* Visual 16 Architectural Steps (White Plaster Risers + Cedar Wood Treads) */}
      {Array.from({ length: stepCount }, (_, idx) => {
        const h = (idx + 1) * stepRise;
        const z = stairStartZ - (idx + 0.5) * stepDepth;
        return (
          <group key={idx}>
            <mesh position={[stairCenterX, h / 2, z]} castShadow receiveShadow>
              <boxGeometry args={[stairWidth, h, stepDepth]} />
              <meshStandardMaterial color={colors.wall} roughness={0.85} />
            </mesh>
            <mesh
              position={[stairCenterX, h - 0.02, z + 0.015]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[stairWidth + 0.02, 0.045, stepDepth + 0.03]} />
              <meshStandardMaterial
                map={cedarMap || null}
                color={colors.cedarWood}
                roughness={materials.woodRoughness}
              />
            </mesh>
          </group>
        );
      })}

      {/* Sloped Cedar & Brass Stair Handrail */}
      <mesh
        position={[stairMaxX + 0.06, floorY / 2 + 0.92, rampMidZ]}
        rotation={[rampPitch, 0, 0]}
        castShadow
      >
        <boxGeometry args={[0.09, 0.07, rampHypotenuse + 0.2]} />
        <meshStandardMaterial color={colors.cedarDark} roughness={0.45} />
      </mesh>

      {/* Visual Mezzanine Deck & Landing Slabs + Cedar Plank Top */}
      <mesh position={[deckCX, slabCenterY, deckCZ]} castShadow receiveShadow>
        <boxGeometry args={[deckW, slabThickness, deckD]} />
        <meshStandardMaterial color={colors.wall} roughness={0.85} />
      </mesh>
      <mesh position={[deckCX, floorY + 0.004, deckCZ]} receiveShadow>
        <boxGeometry args={[deckW - 0.04, 0.01, deckD - 0.04]} />
        <meshStandardMaterial
          map={cedarMap || null}
          color={colors.oakLight}
          roughness={0.48}
        />
      </mesh>

      <mesh position={[landCX, slabCenterY, landCZ]} castShadow receiveShadow>
        <boxGeometry args={[landW, slabThickness, landD]} />
        <meshStandardMaterial color={colors.wall} roughness={0.85} />
      </mesh>
      <mesh position={[landCX, floorY + 0.004, landCZ]} receiveShadow>
        <boxGeometry args={[landW - 0.04, 0.01, landD - 0.04]} />
        <meshStandardMaterial
          map={cedarMap || null}
          color={colors.oakLight}
          roughness={0.48}
        />
      </mesh>

      {/* Glass & Cedar Mezzanine Overlook Balustrade */}
      <mesh position={[deckCX, floorY + railHeight / 2, deckMaxZ]}>
        <boxGeometry args={[deckW, railHeight - 0.08, 0.03]} />
        <meshStandardMaterial
          color="#dff0ff"
          transparent
          opacity={0.26}
          roughness={0.12}
        />
      </mesh>
      <mesh position={[deckCX, floorY + railHeight, deckMaxZ]} castShadow>
        <boxGeometry args={[deckW + 0.08, 0.07, 0.11]} />
        <meshStandardMaterial color={colors.cedarWood} roughness={0.45} />
      </mesh>

      {/* Stairwell Side Glass & Cedar Balustrade */}
      <mesh position={[deckMinX, floorY + railHeight / 2, stairwellEdgeCZ]}>
        <boxGeometry args={[0.03, railHeight - 0.08, stairwellEdgeD]} />
        <meshStandardMaterial
          color="#dff0ff"
          transparent
          opacity={0.26}
          roughness={0.12}
        />
      </mesh>
      <mesh
        position={[deckMinX, floorY + railHeight, stairwellEdgeCZ]}
        castShadow
      >
        <boxGeometry args={[0.11, 0.07, stairwellEdgeD + 0.08]} />
        <meshStandardMaterial color={colors.cedarWood} roughness={0.45} />
      </mesh>

      {/* Upstairs Mezzanine Reading Bench & Moroccan Leather Pouf */}
      <mesh position={[2.8, floorY + 0.24, -10.9]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.46, 0.78]} />
        <meshStandardMaterial color={colors.cedarWood} roughness={0.5} />
      </mesh>
      <mesh position={[2.8, floorY + 0.52, -10.9]} castShadow>
        <boxGeometry args={[2.32, 0.12, 0.72]} />
        <meshStandardMaterial color="#f3ece0" roughness={0.88} />
      </mesh>
      <mesh position={[0.2, floorY + 0.19, -9.8]} castShadow>
        <cylinderGeometry args={[0.42, 0.45, 0.36, 20]} />
        <meshStandardMaterial color={colors.terracotta} roughness={0.72} />
      </mesh>
    </group>
  );
}
