'use client';

import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';

function WallWithOpenings({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  span,
  height,
  thickness,
  color,
  openings = [],
  archTrimColor,
}) {
  const sorted = [...openings].sort((a, b) => a.center - b.center);
  const segments = [];
  let cursor = -span / 2;

  sorted.forEach((op, idx) => {
    const leftEdge = op.center - op.width / 2;
    const rightEdge = op.center + op.width / 2;

    if (leftEdge > cursor + 0.01) {
      const w = leftEdge - cursor;
      segments.push({
        key: `pier-l-${idx}`,
        x: cursor + w / 2,
        y: height / 2,
        w,
        h: height,
      });
    }

    if (op.bottom > 0.01) {
      segments.push({
        key: `sill-${idx}`,
        x: op.center,
        y: op.bottom / 2,
        w: op.width,
        h: op.bottom,
      });
    }

    if (height > op.top + 0.01) {
      const lintelH = height - op.top;
      segments.push({
        key: `lintel-${idx}`,
        x: op.center,
        y: op.top + lintelH / 2,
        w: op.width,
        h: lintelH,
      });
    }

    cursor = rightEdge;
  });

  if (span / 2 > cursor + 0.01) {
    const w = span / 2 - cursor;
    segments.push({
      key: 'pier-end',
      x: cursor + w / 2,
      y: height / 2,
      w,
      h: height,
    });
  }

  return (
    <group position={position} rotation={rotation}>
      {segments.map((seg) => (
        <mesh
          key={seg.key}
          position={[seg.x, seg.y, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[seg.w, seg.h, thickness]} />
          <meshStandardMaterial
            color={color}
            roughness={SCENE_CONFIG.materials.wallRoughness}
          />
        </mesh>
      ))}

      {/* Architectural Moroccan Stepped Arch Frame on Walkable Portals */}
      {sorted
        .filter((op) => op.arch)
        .map((op) => (
          <group key={`arch-${op.center}`}>
            {/* Top Carved Architrave Molding */}
            <mesh position={[op.center, op.top + 0.06, 0]}>
              <boxGeometry
                args={[op.width + 0.34, 0.12, thickness + 0.08]}
              />
              <meshStandardMaterial
                color={archTrimColor}
                roughness={0.65}
              />
            </mesh>
            {/* Corner Corbel Shoulders Giving Moroccan Arch Silhouette */}
            <mesh
              position={[
                op.center - op.width / 2 + 0.22,
                op.top - 0.18,
                0,
              ]}
            >
              <boxGeometry args={[0.44, 0.36, thickness + 0.04]} />
              <meshStandardMaterial color={archTrimColor} roughness={0.75} />
            </mesh>
            <mesh
              position={[
                op.center + op.width / 2 - 0.22,
                op.top - 0.18,
                0,
              ]}
            >
              <boxGeometry args={[0.44, 0.36, thickness + 0.04]} />
              <meshStandardMaterial color={archTrimColor} roughness={0.75} />
            </mesh>
          </group>
        ))}
    </group>
  );
}

export function Walls() {
  const { room, colors } = SCENE_CONFIG;
  const {
    halfWidth,
    halfDepth,
    patioHalfWidth,
    patioHalfDepth,
    height,
    wingHeight,
    wallThickness: t,
  } = room;

  const wingSpanX = halfWidth - patioHalfWidth; // 5.4
  const wingCenterX = patioHalfWidth + wingSpanX / 2; // 8.3
  const patioSpanZ = patioHalfDepth * 2; // 11.6
  const patioSpanX = patioHalfWidth * 2; // 11.2
  const endHallDepth = halfDepth - patioHalfDepth; // 6.2
  const endHallCenterZ = patioHalfDepth + endHallDepth / 2; // 8.9

  return (
    <RigidBody type="fixed" friction={0} restitution={0}>
      {/* 1. West Wing Outer Wall (Projects 1 & 2 + West Garden Serjem) */}
      <WallWithOpenings
        position={[-halfWidth - t / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={wingHeight}
        thickness={t}
        color={colors.wall}
        openings={[{ center: 0, width: 1.9, bottom: 0.95, top: 3.35 }]}
      />

      {/* 2. East Wing Outer Wall (Projects 3 & 4 + East Garden Serjem) */}
      <WallWithOpenings
        position={[halfWidth + t / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={wingHeight}
        thickness={t}
        color={colors.wall}
        openings={[{ center: 0, width: 1.9, bottom: 0.95, top: 3.35 }]}
      />

      {/* 3. West & East Wing North/South End Walls with Garden Windows */}
      <WallWithOpenings
        position={[-wingCenterX, 0, -patioHalfDepth - t / 2]}
        span={wingSpanX + t}
        height={wingHeight}
        thickness={t}
        color={colors.wallWarmAccent}
        openings={[{ center: 0, width: 1.8, bottom: 1.05, top: 3.3 }]}
      />
      <WallWithOpenings
        position={[-wingCenterX, 0, patioHalfDepth + t / 2]}
        span={wingSpanX + t}
        height={wingHeight}
        thickness={t}
        color={colors.wallWarmAccent}
        openings={[{ center: 0, width: 1.8, bottom: 1.05, top: 3.3 }]}
      />
      <WallWithOpenings
        position={[wingCenterX, 0, -patioHalfDepth - t / 2]}
        span={wingSpanX + t}
        height={wingHeight}
        thickness={t}
        color={colors.wallWarmAccent}
        openings={[{ center: 0, width: 1.8, bottom: 1.05, top: 3.3 }]}
      />
      <WallWithOpenings
        position={[wingCenterX, 0, patioHalfDepth + t / 2]}
        span={wingSpanX + t}
        height={wingHeight}
        thickness={t}
        color={colors.wallWarmAccent}
        openings={[{ center: 0, width: 1.8, bottom: 1.05, top: 3.3 }]}
      />

      {/* 4. South Moroccan Salon Outer Walls (3 Serjem Windows) */}
      <WallWithOpenings
        position={[0, 0, halfDepth + t / 2]}
        span={patioSpanX + t * 2}
        height={wingHeight}
        thickness={t}
        color={colors.wallWarmAccent}
        openings={[{ center: 0, width: 4.2, bottom: 1.28, top: 3.45 }]}
      />
      <WallWithOpenings
        position={[-patioHalfWidth - t / 2, 0, endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={wingHeight}
        thickness={t}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 1.28, top: 3.45 }]}
      />
      <WallWithOpenings
        position={[patioHalfWidth + t / 2, 0, endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={wingHeight}
        thickness={t}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 1.28, top: 3.45 }]}
      />

      {/* 5. North Stair & Mezzanine Hall Outer Walls (Ground + Upper Serjems) */}
      <WallWithOpenings
        position={[0, 0, -halfDepth - t / 2]}
        span={patioSpanX + t * 2}
        height={height}
        thickness={t}
        color={colors.wallWarmAccent}
        openings={[{ center: 1.2, width: 4.4, bottom: 3.55, top: 5.45 }]}
      />
      <WallWithOpenings
        position={[-patioHalfWidth - t / 2, 0, -endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={height}
        thickness={t}
        color={colors.wall}
        openings={[{ center: 0, width: 2.0, bottom: 1.65, top: 5.15 }]}
      />
      <WallWithOpenings
        position={[patioHalfWidth + t / 2, 0, -endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={height}
        thickness={t}
        color={colors.wall}
        openings={[{ center: 0, width: 2.0, bottom: 1.0, top: 2.25 }]}
      />

      {/* 6. Interior Byout Partition Walls with Moroccan Arched Portals */}
      <WallWithOpenings
        position={[-patioHalfWidth, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={height}
        thickness={t}
        color={colors.wall}
        archTrimColor={colors.wallArchTrim}
        openings={[
          { center: -3.2, width: 2.4, bottom: 0, top: 3.45, arch: true },
          { center: 3.2, width: 2.4, bottom: 0, top: 3.45, arch: true },
        ]}
      />
      <WallWithOpenings
        position={[patioHalfWidth, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={height}
        thickness={t}
        color={colors.wall}
        archTrimColor={colors.wallArchTrim}
        openings={[
          { center: -3.2, width: 2.4, bottom: 0, top: 3.45, arch: true },
          { center: 3.2, width: 2.4, bottom: 0, top: 3.45, arch: true },
        ]}
      />
      <WallWithOpenings
        position={[0, 0, patioHalfDepth]}
        span={patioSpanX}
        height={height}
        thickness={t}
        color={colors.wall}
        archTrimColor={colors.wallArchTrim}
        openings={[
          { center: 0, width: 6.4, bottom: 0, top: 3.7, arch: true },
        ]}
      />
    </RigidBody>
  );
}
