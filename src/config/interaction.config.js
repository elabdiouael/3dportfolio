export const INTERACTION_CONFIG = {
  focusDistance: 6.0,
  raycastIntervalMs: 100,

  frameEmissiveIdle: 0.0,
  frameEmissiveFocused: 0.62,
  emissiveLerpSpeed: 7.5,
  spotlightLerpSpeed: 6.5,

  videoReleaseDelayMs: 650,

  tour: {
    wallViewingDistance: 3.35,
    wallCameraHeightOffset: -0.35,
    deskViewingOffset: [0, 0.58, 2.45],
    positionDampLambda: 4.2,
    targetDampLambda: 5.4,
  },

  placeholderTexture: {
    width: 1024,
    height: 612,
  },

  keys: {
    forward: ['KeyW', 'ArrowUp'],
    backward: ['KeyS', 'ArrowDown'],
    left: ['KeyA', 'ArrowLeft'],
    right: ['KeyD', 'ArrowRight'],
    sprint: ['ShiftLeft', 'ShiftRight'],
    jump: ['Space'],
    interact: ['KeyE'],
    tourToggle: ['KeyT'],
    pause: ['Escape'],
    tourPrev: ['ArrowLeft'],
    tourNext: ['ArrowRight'],
  },
};
