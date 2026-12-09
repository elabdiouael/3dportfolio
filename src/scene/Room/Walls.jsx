'use client';

import { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getTadelaktPlasterMaps,
  getZelligeMaps,
} from '@/lib/createArchitecturalTextures';
import { getHijabFriezeMaps } from '@/lib/createTextileTextures';

function HijabDrapedPortal({ center, top, width, thickness, hijabMaps }) {
  const pleatOffsets = [-0.22, -0.11, 0, 0.11, 0.22];
  const curtainH = top - 0.12;

  return (
    <group>
      {/* Carved Moroccan Gebs Stucco & Cedar 7jab Arch Frieze */}
      <mesh position={[center, top - 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.34, thickness + 0.06]} />
        <meshStandardMaterial
          map={hijabMaps.map || null}
          bumpMap={hijabMaps.bumpMap || null}
          bumpScale={0.025}
          color="#eadfce"
          roughness={0.72}
        />
      </mesh>

      {/* Smooth Curved Arch Spandrel Ring */}
      <mesh
        position={[center, top - 0.38, 0]}
        rotation={[0, 0, 0]}
        scale={[width * 0.48, 0.32, 1]}
      >
        <torusGeometry args={[1, 0.06, 12, 32, Math.PI]} />
        <meshStandardMaterial color="#8b5d3b" roughness={0.45} />
      </mesh>

      {/* Softly Pleated Velvet/Linen 7joub Portière Drapes With Gold Tie-Backs */}
      {[-1, 1].map((side) => {
        const baseX = center + side * (width / 2 - 0.32);
        return (
          <group key={side} position={[baseX, 0, 0]}>
            {pleatOffsets.map((po, idx) => (
              <mesh
                key={idx}
                position={[po * 0.7, curtainH / 2, (idx % 2) * 0.02]}
                castShadow
              >
                <cylinderGeometry
                  args={[0.065, 0.095, curtainH, 14]}
                />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#ede3d2' : '#e2d5bf'}
                  roughness={0.88}
                />
              </mesh>
            ))}
            {/* Braided Brass/Silk Tie-Back Ring */}
            <mesh
              position={[-side * 0.04, 1.28, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[0.2, 0.022, 10, 20]} />
              <meshStandardMaterial
                color="#c89d4c"
                metalness={0.72}
                roughness={0.28}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function WallWithOpenings({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  span,
  height,
  thickness,
  color,
  plasterMaps,
  zelligeMaps,
  hijabMaps,
  withZelligeDado = false,
  openings = [],
}) {
  const sorted = [...openings].sort((a, b) => a.center - b.center);
  const segments = [];
  const pierSpans = [];
  let cursor = -span / 2;

  sorted.forEach((op, idx) => {
    const leftEdge = op.center - op.width / 2;
    const rightEdge = op.center + op.width / 2;

    if (leftEdge > cursor + 0.01) {
      const w = leftEdge - cursor;
      const cx = cursor + w / 2;
      segments.push({ key: `p-${idx}`, x: cx, y: height / 2, w, h: height });
      pierSpans.push({ key: `z-${idx}`, x: cx, w });
    }
    if (op.bottom > 0.01) {
      segments.push({
        key: `s-${idx}`,
        x: op.center,
        y: op.bottom / 2,
        w: op.width,
        h: op.bottom,
      });
    }
    if (height > op.top + 0.01) {
      const lh = height - op.top;
      segments.push({
        key: `l-${idx}`,
        x: op.center,
        y: op.top + lh / 2,
        w: op.width,
        h: lh,
      });
    }
    cursor = rightEdge;
  });

  if (span / 2 > cursor + 0.01) {
    const w = span / 2 - cursor;
    const cx = cursor + w / 2;
    segments.push({ key: 'p-end', x: cx, y: height / 2, w, h: height });
    pierSpans.push({ key: 'z-end', x: cx, w });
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
            map={plasterMaps.map || null}
            bumpMap={plasterMaps.bumpMap || null}
            bumpScale={0.016}
            color={color}
            roughness={0.76}
          />
        </mesh>
      ))}

      {/* Glossy Hand-Chiseled Moroccan Zellige Wainscoting Dado on Salon & Patio Piers */}
      {withZelligeDado &&
        pierSpans.map((p) => (
          <group key={p.key}>
            <mesh position={[p.x, 0.54, 0]} receiveShadow>
              <boxGeometry args={[p.w - 0.02, 1.08, thickness + 0.024]} />
              <meshStandardMaterial
                map={zelligeMaps.map || null}
                bumpMap={zelligeMaps.bumpMap || null}
                bumpScale={0.016}
                roughness={0.14}
                metalness={0.1}
                envMapIntensity={1.2}
              />
            </mesh>
            <mesh position={[p.x, 1.1, 0]}>
              <boxGeometry args={[p.w, 0.045, thickness + 0.045]} />
              <meshStandardMaterial color="#7d5233" roughness={0.45} />
            </mesh>
          </group>
        ))}

      {/* Carved Stucco & Draped 7joub Portals */}
      {sorted
        .filter((op) => op.hijab)
        .map((op) => (
          <HijabDrapedPortal
            key={`hijab-${op.center}`}
            center={op.center}
            top={op.top}
            width={op.width}
            thickness={thickness}
            hijabMaps={hijabMaps}
          />
        ))}
    </group>
  );
}

export function Walls() {
  const { room, colors } = SCENE_CONFIG;
  const plasterMaps = useMemo(() => getTadelaktPlasterMaps(3, 2), []);
  const zelligeMaps = useMemo(() => getZelligeMaps(5, 2), []);
  const hijabMaps = useMemo(() => getHijabFriezeMaps(5, 1), []);

  const {
    halfWidth,
    halfDepth,
    patioHalfWidth,
    patioHalfDepth,
    height,
    wingHeight,
    wallThickness: t,
  } = room;

  const wingSpanX = halfWidth - patioHalfWidth;
  const wingCenterX = patioHalfWidth + wingSpanX / 2;
  const patioSpanZ = patioHalfDepth * 2;
  const patioSpanX = patioHalfWidth * 2;
  const endHallDepth = halfDepth - patioHalfDepth;
  const endHallCenterZ = patioHalfDepth + endHallDepth / 2;

  const shared = { plasterMaps, zelligeMaps, hijabMaps, thickness: t };

  return (
    <RigidBody type="fixed" friction={0} restitution={0}>
      {/* Floor-to-Ceiling Curtain-Wall Window Cutouts in West & East Wings (ref1.png) */}
      <WallWithOpenings
        {...shared}
        position={[-halfWidth - t / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.12, top: 3.85 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[halfWidth + t / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.12, top: 3.85 }]}
      />

      {/* Wing End Walls with Tall Architectural Windows */}
      {[-wingCenterX, wingCenterX].map((wx) =>
        [-patioHalfDepth - t / 2, patioHalfDepth + t / 2].map((wz) => (
          <WallWithOpenings
            {...shared}
            key={`${wx}-${wz}`}
            position={[wx, 0, wz]}
            span={wingSpanX + t}
            height={wingHeight}
            color={colors.wallWarmAccent}
            openings={[{ center: 0, width: 2.2, bottom: 0.12, top: 3.85 }]}
          />
        ))
      )}

      {/* South Moroccan Salon Walls with Zellige Dado & Wide Courtyard Serjems */}
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[0, 0, halfDepth + t / 2]}
        span={patioSpanX + t * 2}
        height={wingHeight}
        color={colors.wallWarmAccent}
        openings={[{ center: 0, width: 4.6, bottom: 1.22, top: 3.75 }]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[-patioHalfWidth - t / 2, 0, endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.5, bottom: 1.22, top: 3.75 }]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[patioHalfWidth + t / 2, 0, endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.5, bottom: 1.22, top: 3.75 }]}
      />

      {/* North Stair & Mezzanine Double-Height Curtain Walls */}
      <WallWithOpenings
        {...shared}
        position={[0, 0, -halfDepth - t / 2]}
        span={patioSpanX + t * 2}
        height={height}
        color={colors.wallWarmAccent}
        openings={[{ center: 1.2, width: 4.8, bottom: 3.2, top: 5.65 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[-patioHalfWidth - t / 2, 0, -endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={height}
        color={colors.wall}
        openings={[{ center: 0, width: 2.4, bottom: 0.35, top: 5.5 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[patioHalfWidth + t / 2, 0, -endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={height}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.95, top: 2.3 }]}
      />

      {/* Interior Byout Partition Walls with Zellige Wainscoting & Draped 7joub Portals */}
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[-patioHalfWidth, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={height}
        color={colors.wall}
        openings={[
          { center: -3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
          { center: 3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
        ]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[patioHalfWidth, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={height}
        color={colors.wall}
        openings={[
          { center: -3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
          { center: 3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
        ]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[0, 0, patioHalfDepth]}
        span={patioSpanX}
        height={height}
        color={colors.wall}
        openings={[
          { center: 0, width: 6.8, bottom: 0, top: 3.9, hijab: true },
        ]}
      />
    </RigidBody>
  );
}
