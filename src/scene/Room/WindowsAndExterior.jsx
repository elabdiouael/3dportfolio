'use client';

import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';

function BronzeCurtainWindow({
  position,
  rotation = [0, 0, 0],
  width,
  height,
  drapes = true,
}) {
  const { room } = SCENE_CONFIG;
  const frameDepth = room.wallThickness + 0.05;
  const bar = 0.055;
  const bronzeColor = '#28221d';

  return (
    <group position={position} rotation={rotation}>
      {/* Anodized Dark-Bronze Architectural Curtain-Wall Frame (inspired by ref1.png) */}
      <mesh position={[0, height / 2 - bar / 2, 0]}>
        <boxGeometry args={[width, bar, frameDepth]} />
        <meshStandardMaterial
          color={bronzeColor}
          metalness={0.72}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, -height / 2 + bar / 2, 0]}>
        <boxGeometry args={[width, bar + 0.015, frameDepth + 0.04]} />
        <meshStandardMaterial
          color={bronzeColor}
          metalness={0.72}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-width / 2 + bar / 2, 0, 0]}>
        <boxGeometry args={[bar, height, frameDepth]} />
        <meshStandardMaterial
          color={bronzeColor}
          metalness={0.72}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[width / 2 - bar / 2, 0, 0]}>
        <boxGeometry args={[bar, height, frameDepth]} />
        <meshStandardMaterial
          color={bronzeColor}
          metalness={0.72}
          roughness={0.3}
        />
      </mesh>

      {/* Slim Dark-Bronze Mullions & Transom */}
      <mesh>
        <boxGeometry args={[0.036, height - bar * 2, 0.06]} />
        <meshStandardMaterial
          color={bronzeColor}
          metalness={0.72}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, height * 0.14, 0]}>
        <boxGeometry args={[width - bar * 2, 0.036, 0.06]} />
        <meshStandardMaterial
          color={bronzeColor}
          metalness={0.72}
          roughness={0.3}
        />
      </mesh>
      {width > 3.2 &&
        [-width * 0.25, width * 0.25].map((mx) => (
          <mesh key={mx} position={[mx, 0, 0]}>
            <boxGeometry args={[0.034, height - bar * 2, 0.06]} />
            <meshStandardMaterial
              color={bronzeColor}
              metalness={0.72}
              roughness={0.3}
            />
          </mesh>
        ))}

      {/* Specular Architectural Glass */}
      <RigidBody type="fixed" friction={0}>
        <mesh>
          <boxGeometry args={[width - bar * 2, height - bar * 2, 0.02]} />
          <meshStandardMaterial
            color="#eef7ff"
            transparent
            opacity={0.14}
            roughness={0.06}
            metalness={0.15}
            envMapIntensity={1.4}
          />
        </mesh>
      </RigidBody>

      {/* Softly Pleated Cylindrical Linen Drapes */}
      {drapes &&
        [-1, 1].map((side) => (
          <group
            key={side}
            position={[
              side * (width / 2 + 0.14),
              -0.06,
              frameDepth / 2 + 0.05,
            ]}
          >
            {[-0.07, 0, 0.07].map((px, idx) => (
              <mesh key={idx} position={[px, 0, (idx % 2) * 0.015]} castShadow>
                <cylinderGeometry
                  args={[0.052, 0.068, height + 0.28, 12]}
                />
                <meshStandardMaterial color="#f8f4ec" roughness={0.92} />
              </mesh>
            ))}
          </group>
        ))}
    </group>
  );
}

function MediterraneanPalm({ position, scale = 1 }) {
  const frondAngles = [0, 0.63, 1.26, 1.89, 2.52, 3.15, 3.78, 4.41, 5.04, 5.67];
  return (
    <group position={position} scale={scale}>
      {/* Slightly Curved Multi-Segment Textured Palm Trunk */}
      <mesh position={[0, 1.2, 0]} rotation={[0.05, 0, 0.03]} castShadow>
        <cylinderGeometry args={[0.15, 0.22, 2.4, 12]} />
        <meshStandardMaterial color="#6e543e" roughness={0.92} />
      </mesh>
      <mesh position={[0.08, 3.3, 0.1]} rotation={[0.08, 0, -0.02]} castShadow>
        <cylinderGeometry args={[0.11, 0.15, 2.0, 12]} />
        <meshStandardMaterial color="#7a5e46" roughness={0.92} />
      </mesh>

      {/* Arching Crown of Palm Fronds (ref1.png) */}
      <group position={[0.14, 4.25, 0.16]}>
        {frondAngles.map((ang, idx) => (
          <group key={idx} rotation={[0, ang, 0]}>
            <mesh
              position={[0.78, 0.15 - (idx % 2) * 0.12, 0]}
              rotation={[0, 0, -0.42 - (idx % 3) * 0.14]}
              scale={[1.55, 0.08, 0.34]}
              castShadow
            >
              <sphereGeometry args={[0.6, 10, 8]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#4d6b3c' : '#5e7d49'}
                roughness={0.82}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function OrganicOliveTree({ position, scale = 1 }) {
  const boughs = [
    { pos: [0, 2.55, 0], rot: [0, 0, 0], s: [1.45, 0.82, 1.3], c: '#587148' },
    { pos: [0.75, 2.25, 0.4], rot: [0.2, 0, -0.35], s: [1.05, 0.68, 0.95], c: '#688256' },
    { pos: [-0.7, 2.35, -0.35], rot: [-0.2, 0, 0.38], s: [1.1, 0.72, 1.0], c: '#4c643e' },
    { pos: [0.25, 2.95, -0.45], rot: [0, 0.4, 0.1], s: [0.95, 0.62, 0.9], c: '#6e885b' },
  ];

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.95, 0]} rotation={[0.04, 0, -0.05]} castShadow>
        <cylinderGeometry args={[0.13, 0.22, 1.9, 10]} />
        <meshStandardMaterial color="#5c4736" roughness={0.92} />
      </mesh>
      <mesh position={[0.32, 1.85, 0.18]} rotation={[0.22, 0, -0.42]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 0.95, 8]} />
        <meshStandardMaterial color="#5c4736" roughness={0.92} />
      </mesh>
      <mesh position={[-0.3, 1.9, -0.15]} rotation={[-0.2, 0, 0.44]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 0.95, 8]} />
        <meshStandardMaterial color="#5c4736" roughness={0.92} />
      </mesh>

      {boughs.map((b, idx) => (
        <mesh
          key={idx}
          position={b.pos}
          rotation={b.rot}
          scale={b.s}
          castShadow
        >
          <dodecahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial color={b.c} roughness={0.86} />
        </mesh>
      ))}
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
      {/* Floor-to-Ceiling Dark-Bronze Wing Windows (ref1.png) */}
      <BronzeCurtainWindow
        position={[-wx, 1.985, 0]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.2}
        height={3.73}
      />
      <BronzeCurtainWindow
        position={[wx, 1.985, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.2}
        height={3.73}
      />
      {[-8.3, 8.3].map((xPos) => (
        <group key={xPos}>
          <BronzeCurtainWindow
            position={[xPos, 1.985, -pz]}
            width={2.2}
            height={3.73}
          />
          <BronzeCurtainWindow
            position={[xPos, 1.985, pz]}
            rotation={[0, Math.PI, 0]}
            width={2.2}
            height={3.73}
          />
        </group>
      ))}

      {/* South Moroccan Salon Serjem Trio */}
      <BronzeCurtainWindow
        position={[0, 2.485, hz]}
        rotation={[0, Math.PI, 0]}
        width={4.6}
        height={2.53}
      />
      <BronzeCurtainWindow
        position={[-px, 2.485, 8.9]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.5}
        height={2.53}
      />
      <BronzeCurtainWindow
        position={[px, 2.485, 8.9]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.5}
        height={2.53}
      />

      {/* Double-Height Stairwell Curtain-Wall & Panoramic Mezzanine Window */}
      <BronzeCurtainWindow
        position={[1.2, 4.425, -hz]}
        width={4.8}
        height={2.45}
      />
      <BronzeCurtainWindow
        position={[-px, 2.925, -8.9]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.4}
        height={5.15}
        drapes={false}
      />
      <BronzeCurtainWindow
        position={[px, 1.625, -8.9]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.2}
        height={1.35}
        drapes={false}
      />

      {/* Sunlit Exterior Villa Grounds, Travertine Veranda & Reflecting Pool */}
      <mesh position={[0, -0.09, 0]} receiveShadow>
        <boxGeometry args={[96, 0.12, 96]} />
        <meshStandardMaterial color="#688052" roughness={0.94} />
      </mesh>
      <mesh position={[0, -0.04, 0]} receiveShadow>
        <boxGeometry args={[32, 0.08, 34]} />
        <meshStandardMaterial color="#dfd4c2" roughness={0.72} />
      </mesh>
      {/* Tranquil Exterior Courtyard Reflecting Pool Outside West Windows */}
      <mesh position={[-14.2, -0.01, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.04, 9.6]} />
        <meshStandardMaterial
          color="#2c6e7a"
          roughness={0.05}
          metalness={0.2}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Warm Rammed-Earth / Pisé Villa Perimeter Garden Walls */}
      <mesh position={[0, 1.4, -25]}>
        <boxGeometry args={[54, 2.8, 0.45]} />
        <meshStandardMaterial color="#c9a889" roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.4, 25]}>
        <boxGeometry args={[54, 2.8, 0.45]} />
        <meshStandardMaterial color="#c9a889" roughness={0.88} />
      </mesh>
      <mesh position={[-26, 1.4, 0]}>
        <boxGeometry args={[0.45, 2.8, 50]} />
        <meshStandardMaterial color="#c9a889" roughness={0.88} />
      </mesh>
      <mesh position={[26, 1.4, 0]}>
        <boxGeometry args={[0.45, 2.8, 50]} />
        <meshStandardMaterial color="#c9a889" roughness={0.88} />
      </mesh>

      {/* Lush Multi-Branch Olive Groves & Architectural Palms Outside Every Serjem */}
      <MediterraneanPalm position={[-17.2, 0, -2.2]} scale={1.1} />
      <MediterraneanPalm position={[-10.0, 0, 9.8]} scale={1.0} />
      <MediterraneanPalm position={[16.8, 0, 2.4]} scale={1.15} />
      <MediterraneanPalm position={[-2.4, 0, -16.8]} scale={1.2} />

      <OrganicOliveTree position={[-17.0, 0, 2.8]} scale={1.15} />
      <OrganicOliveTree position={[-9.4, 0, -9.4]} scale={1.1} />
      <OrganicOliveTree position={[15.8, 0, -2.0]} scale={1.2} />
      <OrganicOliveTree position={[9.4, 0, 9.4]} scale={1.05} />
      <OrganicOliveTree position={[9.4, 0, -9.4]} scale={1.15} />
      <OrganicOliveTree position={[-2.6, 0, 16.8]} scale={1.2} />
      <OrganicOliveTree position={[3.2, 0, 17.2]} scale={1.1} />
      <OrganicOliveTree position={[3.4, 0, -16.2]} scale={1.3} />
    </group>
  );
}
