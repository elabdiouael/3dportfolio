'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { TOUR_STOPS } from '@/data/projects';
import { openFocusedExhibitLink } from '@/hooks/useKeyboardControls';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';
import {
  releaseGalleryPointerLock,
  requestGalleryPointerLock,
} from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';

function clampWalkableXZ(x, z) {
  const { room, desk } = SCENE_CONFIG;
  const margin = PLAYER_CONFIG.capsuleRadius + 0.3;
  const safeZ = THREE.MathUtils.clamp(
    z,
    -room.halfDepth + margin,
    room.halfDepth - margin
  );
  const maxAbsX =
    Math.abs(safeZ) <= room.patioHalfDepth - margin
      ? room.halfWidth - margin
      : room.patioHalfWidth - margin;
  const safeX = THREE.MathUtils.clamp(x, -maxAbsX, maxAbsX);

  const halfDeskW = desk.plinthWidth / 2 + margin;
  const halfDeskD = desk.plinthDepth / 2 + margin;
  const dx = safeX - desk.position[0];
  const dz = safeZ - desk.position[2];

  if (Math.abs(dx) < halfDeskW && Math.abs(dz) < halfDeskD) {
    return [safeX, desk.position[2] + (dz >= 0 ? halfDeskD : -halfDeskD)];
  }
  return [safeX, safeZ];
}

export function CameraController({ bodyRef }) {
  const storeApi = useThree((s) => s.get);
  const yawRef = useRef(PLAYER_CONFIG.initialYaw);
  const pitchRef = useRef(PLAYER_CONFIG.initialPitch);
  const prevPhaseRef = useRef('start');
  const eulerRef = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const tourLookAtRef = useRef(new THREE.Vector3(0, 1.7, 0));
  const forwardScratchRef = useRef(new THREE.Vector3());
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const { camera, gl } = storeApi();
    const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;
    camera.position.set(sx, sy + PLAYER_CONFIG.eyeHeightOffset, sz);
    eulerRef.current.set(PLAYER_CONFIG.initialPitch, PLAYER_CONFIG.initialYaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(eulerRef.current);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMotionChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMotionChange);

    const domElement = gl.domElement;
    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === domElement;
      const store = useGameStore.getState();
      store.setPointerLocked(locked);
      if (!locked && store.phase === 'explore' && !store.isClassicView) {
        store.pause();
      }
    };

    const onMouseMove = (event) => {
      const store = useGameStore.getState();
      if (store.phase !== 'explore' || !store.isPointerLocked || store.isClassicView) return;
      yawRef.current -= event.movementX * PLAYER_CONFIG.mouseSensitivity;
      pitchRef.current = THREE.MathUtils.clamp(
        pitchRef.current - event.movementY * PLAYER_CONFIG.mouseSensitivity,
        PLAYER_CONFIG.minPitch,
        PLAYER_CONFIG.maxPitch
      );
    };

    const onCanvasMouseDown = (event) => {
      if (event.button !== 0) return;
      const store = useGameStore.getState();
      if (store.isClassicView || store.phase !== 'explore') return;
      if (store.isPointerLocked) openFocusedExhibitLink();
      else requestGalleryPointerLock();
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    document.addEventListener('mousemove', onMouseMove);
    domElement.addEventListener('mousedown', onCanvasMouseDown);

    return () => {
      mq.removeEventListener('change', onMotionChange);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      document.removeEventListener('mousemove', onMouseMove);
      domElement.removeEventListener('mousedown', onCanvasMouseDown);
    };
  }, [storeApi]);

  useFrame(({ camera }, delta) => {
    const { phase, tourIndex } = useGameStore.getState();
    const prevPhase = prevPhaseRef.current;

    if (prevPhase !== phase) {
      if (phase === 'tour') {
        releaseGalleryPointerLock();
        forwardScratchRef.current.set(0, 0, -1).applyQuaternion(camera.quaternion);
        tourLookAtRef.current.copy(camera.position).addScaledVector(forwardScratchRef.current, 3.5);
      } else if (prevPhase === 'tour' && phase === 'explore') {
        const [safeX, safeZ] = clampWalkableXZ(camera.position.x, camera.position.z);
        if (bodyRef.current) {
          bodyRef.current.setTranslation({ x: safeX, y: PLAYER_CONFIG.standingBodyY, z: safeZ }, true);
          bodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
        }
        eulerRef.current.setFromQuaternion(camera.quaternion, 'YXZ');
        yawRef.current = eulerRef.current.y;
        pitchRef.current = THREE.MathUtils.clamp(eulerRef.current.x, PLAYER_CONFIG.minPitch, PLAYER_CONFIG.maxPitch);
      }
      prevPhaseRef.current = phase;
    }

    if (phase === 'tour') {
      const stop = TOUR_STOPS[tourIndex] || TOUR_STOPS[0];
      if (!stop) return;
      const { position, target } = getExhibitViewpoint(stop);
      const { positionDampLambda, targetDampLambda } = INTERACTION_CONFIG.tour;

      if (reducedMotionRef.current) {
        camera.position.copy(position);
        tourLookAtRef.current.copy(target);
      } else {
        camera.position.set(
          THREE.MathUtils.damp(camera.position.x, position.x, positionDampLambda, delta),
          THREE.MathUtils.damp(camera.position.y, position.y, positionDampLambda, delta),
          THREE.MathUtils.damp(camera.position.z, position.z, positionDampLambda, delta)
        );
        tourLookAtRef.current.set(
          THREE.MathUtils.damp(tourLookAtRef.current.x, target.x, targetDampLambda, delta),
          THREE.MathUtils.damp(tourLookAtRef.current.y, target.y, targetDampLambda, delta),
          THREE.MathUtils.damp(tourLookAtRef.current.z, target.z, targetDampLambda, delta)
        );
      }
      camera.lookAt(tourLookAtRef.current);
      return;
    }

    if (bodyRef.current) {
      const pos = bodyRef.current.translation();
      camera.position.set(pos.x, pos.y + PLAYER_CONFIG.eyeHeightOffset, pos.z);
    }
    eulerRef.current.set(pitchRef.current, yawRef.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(eulerRef.current);
  });

  return null;
}
