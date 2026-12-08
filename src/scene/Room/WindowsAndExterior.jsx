'use client';

import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';

function SerjemWindow({
  position,
  rotation = [0, 0, 0],
  width,
  height,
  curtains = true,
}) {
  const { colors, room } = SCENE_CONFIG;
  const frameDepth = room.wallThickness + 0.06;
  const bar = 0.065;

  return (
    <group position={position} rotation={rotation}>
      {/* Outer Cedar Frame */}
      <mesh position={[0, height / 2 - bar / 2, 0]}>
        <boxGeometry args={[width, bar, frameDepth]} />
        <meshStandardMaterial color={colors.cedarDark} roughness={0.48} />
      </mesh>
      <mesh position={[0, -height / 2 + bar / 2, 0]}>
        <boxGeometry args={[width, bar + 0.02, frameDepth + 0.06]} />
        <meshStandardMaterial color={colors.cedarWood} roughness={0.48} />
      </mesh>
      <mesh position={[-width / 2 + bar / 2, 0, 0]}>
        <boxGeometry args={[bar, height, frameDepth]} />
        <meshStandardMaterial color={colors.cedarDark} roughness={0.48} />
      </mesh>
      <mesh position={[width / 2 - bar / 2, 0, 0]}>
        <boxGeometry args={[bar, height, frameDepth]} />
        <meshStandardMaterial color={colors.cedarDark} roughness={0.48} />
      </mesh>

      {/* Architectural Casement Mullions & Moroccan Transom */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.045, height - bar * 2, 0.06]} />
        <meshStandardMaterial color={colors.cedarWood} roughness={0.5} />
      </mesh>
      <mesh position={[0, height * 0.16, 0]}>
        <boxGeometry args={[width - bar * 2, 0.04, 0.06]} />
        <meshStandardMaterial color={colors.cedarWood} roughness={0.5} />
      </mesh>
      {width > 3.2 && (
        <>
          <mesh position={[-width * 0.25, 0, 0]}>
            <boxGeometry args={[0.04, height - bar * 2, 0.06]} />
            <meshStandardMaterial color={colors.cedarWood} roughness={0.5} />
          </mesh>
          <mesh position={[width * 0.25, 0, 0]}>
            <boxGeometry args={[0.04, height - bar * 2, 0.06]} />
            <meshStandardMaterial color={colors.cedarWood} roughness={0.5} />
          </mesh>
        </>
      )}

      {/* Clear Daylight Glass Pane (Blocks Player Exit While Letting Sun Pour In) */}
      <RigidBody type="fixed" friction={0}>
        <mesh>
          <boxGeometry args={[width - bar * 2, height - bar * 2, 0.02]} />
          <meshStandardMaterial
            color="#eef7ff"
            transparent
            opacity={0.14}
            roughness={0.08}
          />
        </mesh>
      </RigidBody>

      {/* Soft Sheer Linen Interior Drapes */}
      {curtains && (
        <>
          <mesh
            position={[-width / 2 - 0.14, -0.18, frameDepth / 2 + 0.05]}
            castShadow
          >
            <boxGeometry args={[0.26, height + 0.45, 0.06]} />
            <meshStandardMaterial
              color={colors.linenCurtain}
              roughness={0.95}
            />
          </mesh>
          <mesh
            position={[width / 2 + 0.14, -0.18, frameDepth / 2 + 0.05]}
            castShadow
          >
            <boxGeometry args={[0.26, height + 0.45, 0.06]} />
            <meshStandardMaterial
              color={colors.linenCurtain}
              roughness={0.95}
            />
          </mesh>
        </>
      )}
    </group>
  );
}

function GardenTree({ position, scale = 1, cypress = false }) {
  const { colors } = SCENE_CONFIG;
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.2, 2.2, 10]} />
        <meshStandardMaterial color={colors.cedarDark} roughness={0.9} />
      </mesh>
      {cypress ? (
        <mesh position={[0, 3.4, 0]} castShadow>
          <coneGeometry args={[0.85, 3.8, 12]} />
          <meshStandardMaterial color={colors.cypressFoliage} roughness={0.85} />
        </mesh>
      ) : (
        <>
          <mesh position={[0, 2.6, 0]} castShadow>
            <sphereGeometry args={[1.25, 14, 12]} />
            <meshStandardMaterial color={colors.oliveFoliage} roughness={0.88} />
          </mesh>
          <mesh position={[0.65, 2.35, 0.35]} castShadow>
            <sphereGeometry args={[0.85, 12, 10]} />
            <meshStandardMaterial color="#6c8659" roughness={0.88} />
          </mesh>
          <mesh position={[-0.55, 2.4, -0.3]} castShadow>
            <sphereGeometry args={[0.9, 12, 10]} />
            <meshStandardMaterial color="#546d44" roughness={0.88} />
          </mesh>
        </>
      )}
    </group>
  );
}

export function WindowsAndExterior() {
  const { room, colors } = SCENE_CONFIG;
  const t = room.wallThickness;
  const wx = room.halfWidth + t / 2;
  const px = room.patioHalfWidth + t / 2;
  const hz = room.halfDepth + t / 2;
  const pz = room.patioHalfDepth + t / 2;

  return (
    <group>
      {/* 9 Architectural Cedar-Framed Serjem Windows */}
      <SerjemWindow
        position={[-wx, 2.15, 0]}
        rotation={[0, Math.PI / 2, 0]}
        width={1.9}
        height={2.4}
      />
      <SerjemWindow
        position={[wx, 2.15, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={1.9}
        height={2.4}
      />
      <SerjemWindow position={[-8.3, 2.175, -pz]} width={1.8} height={2.25} />
      <SerjemWindow
        position={[-8.3, 2.175, pz]}
        rotation={[0, Math.PI, 0]}
        width={1.8}
        height={2.25}
      />
      <SerjemWindow position={[8.3, 2.175, -pz]} width={1.8} height={2.25} />
      <SerjemWindow
        position={[8.3, 2.175, pz]}
        rotation={[0, Math.PI, 0]}
        width={1.8}
        height={2.25}
      />

      {/* South Moroccan Salon Serjem Trio */}
      <SerjemWindow
        position={[0, 2.365, hz]}
        rotation={[0, Math.PI, 0]}
        width={4.2}
        height={2.17}
      />
      <SerjemWindow
        position={[-px, 2.365, 8.9]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.2}
        height={2.17}
      />
      <SerjemWindow
        position={[px, 2.365, 8.9]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.2}
        height={2.17}
      />

      {/* North Stairwell Vertical Serjem & Mezzanine Panoramic Serjem */}
      <SerjemWindow
        position={[1.2, 4.5, -hz]}
        width={4.4}
        height={1.9}
      />
      <SerjemWindow
        position={[-px, 3.4, -8.9]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.0}
        height={3.5}
        curtains={false}
      />
      <SerjemWindow
        position={[px, 1.625, -8.9]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.0}
        height={1.25}
        curtains={false}
      />

      {/* Exterior Sunlit Moroccan Villa Estate Grounds & Olive/Cypress Garden */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[92, 0.12, 92]} />
        <meshStandardMaterial color={colors.exteriorGrass} roughness={0.95} />
      </mesh>
      <mesh position={[0, -0.04, 0]} receiveShadow>
        <boxGeometry args={[31, 0.08, 33]} />
        <meshStandardMaterial color={colors.exteriorGround} roughness={0.82} />
      </mesh>

      {/* Exterior Villa Compound Ochre Garden Walls */}
      <mesh position={[0, 1.3, -24]}>
        <boxGeometry args={[52, 2.6, 0.45]} />
        <meshStandardMaterial color={colors.terracotta} roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.3, 24]}>
        <boxGeometry args={[52, 2.6, 0.45]} />
        <meshStandardMaterial color={colors.terracotta} roughness={0.88} />
      </mesh>
      <mesh position={[-25, 1.3, 0]}>
        <boxGeometry args={[0.45, 2.6, 48]} />
        <meshStandardMaterial color={colors.terracotta} roughness={0.88} />
      </mesh>
      <mesh position={[25, 1.3, 0]}>
        <boxGeometry args={[0.45, 2.6, 48]} />
        <meshStandardMaterial color={colors.terracotta} roughness={0.88} />
      </mesh>

      {/* Olive & Cypress Trees Visible Outside Every Serjem Window */}
      <GardenTree position={[-15.2, 0, -1.2]} scale={1.15} />
      <GardenTree position={[-16.8, 0, 3.6]} scale={0.95} cypress />
      <GardenTree position={[-9.2, 0, 9.4]} scale={1.05} />
      <GardenTree position={[-9.5, 0, -9.6]} scale={1.1} cypress />

      <GardenTree position={[15.4, 0, 0.8]} scale={1.2} />
      <GardenTree position={[17.0, 0, -3.5]} scale={1.0} cypress />
      <GardenTree position={[9.2, 0, 9.5]} scale={1.05} />
      <GardenTree position={[9.4, 0, -9.5]} scale={1.15} />

      <GardenTree position={[-2.2, 0, 16.5]} scale={1.2} />
      <GardenTree position={[3.4, 0, 17.4]} scale={1.05} cypress />
      <GardenTree position={[-1.5, 0, -17.0]} scale={1.35} />
      <GardenTree position={[3.6, 0, -16.4]} scale={1.25} cypress />
    </group>
  );
}
