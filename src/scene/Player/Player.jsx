'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CapsuleCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { useKeyboardControls } from '@/hooks/useKeyboardControls';
import { useGameStore } from '@/store/useGameStore';

const WORLD_FORWARD = new THREE.Vector3(0, 0, -1);
const WORLD_RIGHT = new THREE.Vector3(1, 0, 0);

export function Player({ bodyRef }) {
  const { camera } = useThree();
  const inputRef = useKeyboardControls();

  const forwardVecRef = useRef(new THREE.Vector3());
  const rightVecRef = useRef(new THREE.Vector3());
  const moveVecRef = useRef(new THREE.Vector3());

  useFrame(() => {
    const body = bodyRef.current;
    if (!body) return;

    const { phase, isClassicView } = useGameStore.getState();

    if (phase !== 'explore' || isClassicView) {
      const vel = body.linvel();
      if (vel.x !== 0 || vel.y !== 0 || vel.z !== 0) {
        body.setLinvel({ x: 0, y: 0, z: 0 }, true);
      }
      return;
    }

    const input = inputRef.current;
    const forward = forwardVecRef.current
      .copy(WORLD_FORWARD)
      .applyQuaternion(camera.quaternion);
    forward.y = 0;
    if (forward.lengthSq() > 0) forward.normalize();

    const right = rightVecRef.current
      .copy(WORLD_RIGHT)
      .applyQuaternion(camera.quaternion);
    right.y = 0;
    if (right.lengthSq() > 0) right.normalize();

    const moveZ = Number(input.forward) - Number(input.backward);
    const moveX = Number(input.right) - Number(input.left);

    const moveDir = moveVecRef.current.set(0, 0, 0);
    moveDir.addScaledVector(forward, moveZ);
    moveDir.addScaledVector(right, moveX);

    if (moveDir.lengthSq() > 0) {
      moveDir.normalize();
    }

    const speed = input.sprint
      ? PLAYER_CONFIG.sprintSpeed
      : PLAYER_CONFIG.walkSpeed;

    const currentVel = body.linvel();
    let nextY = currentVel.y;

    if (
      input.jump &&
      Math.abs(currentVel.y) < PLAYER_CONFIG.groundedThreshold
    ) {
      nextY = PLAYER_CONFIG.jumpVelocity;
    }

    body.setLinvel(
      {
        x: moveDir.x * speed,
        y: nextY,
        z: moveDir.z * speed,
      },
      true
    );

    const pos = body.translation();
    if (pos.y < -2) {
      const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;
      body.setTranslation({ x: sx, y: sy, z: sz }, true);
      body.setLinvel({ x: 0, y: 0, z: 0 }, true);
    }
  });

  return (
    <RigidBody
      ref={bodyRef}
      colliders={false}
      type="dynamic"
      position={PLAYER_CONFIG.spawnPosition}
      mass={PLAYER_CONFIG.mass}
      linearDamping={PLAYER_CONFIG.linearDamping}
      friction={PLAYER_CONFIG.friction}
      restitution={PLAYER_CONFIG.restitution}
      enabledRotations={[false, false, false]}
      lockRotations
    >
      <CapsuleCollider
        args={[PLAYER_CONFIG.capsuleHalfHeight, PLAYER_CONFIG.capsuleRadius]}
        friction={PLAYER_CONFIG.friction}
        restitution={PLAYER_CONFIG.restitution}
      />
    </RigidBody>
  );
}
