export const PLAYER_CONFIG = {
  spawnPosition: [3.45, 0.86, 10.1],
  initialYaw: 0.52,
  initialPitch: -0.06,

  walkSpeed: 4.8,
  sprintSpeed: 7.4,
  jumpVelocity: 4.5,
  groundedThreshold: 0.12,

  capsuleHalfHeight: 0.52,
  capsuleRadius: 0.32,
  eyeHeightOffset: 0.84,
  standingBodyY: 0.86,

  mass: 1,
  linearDamping: 0,
  friction: 0,
  restitution: 0,
  gravity: [0, -15, 0],

  mouseSensitivity: 0.002,
  minPitch: -Math.PI * 0.44,
  maxPitch: Math.PI * 0.44,
};
