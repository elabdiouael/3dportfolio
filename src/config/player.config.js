export const PLAYER_CONFIG = {
  spawnPosition: [0, 0.86, 8.4],
  initialYaw: 0,
  initialPitch: 0,

  walkSpeed: 4.4,
  sprintSpeed: 6.8,
  jumpVelocity: 4.2,
  groundedThreshold: 0.08,

  capsuleHalfHeight: 0.52,
  capsuleRadius: 0.34,
  eyeHeightOffset: 0.84,
  standingBodyY: 0.86,

  mass: 1,
  linearDamping: 0,
  friction: 0,
  restitution: 0,
  gravity: [0, -14, 0],

  mouseSensitivity: 0.002,
  minPitch: -Math.PI * 0.42,
  maxPitch: Math.PI * 0.42,
};
