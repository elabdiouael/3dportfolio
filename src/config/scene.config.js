const ROOM_WIDTH = 14;
const ROOM_DEPTH = 22;
const ROOM_HEIGHT = 5.4;
const WALL_THICKNESS = 0.5;
const FLOOR_THICKNESS = 0.4;
const CEILING_THICKNESS = 0.36;

const HALF_WIDTH = ROOM_WIDTH / 2;
const HALF_DEPTH = ROOM_DEPTH / 2;

const FRAME_MOUNT_PROUD = 0.045;

export const SCENE_CONFIG = {
  dpr: [1, 2],
  cameraFov: 58,
  cameraNear: 0.1,
  cameraFar: 80,

  room: {
    width: ROOM_WIDTH,
    depth: ROOM_DEPTH,
    height: ROOM_HEIGHT,
    halfWidth: HALF_WIDTH,
    halfDepth: HALF_DEPTH,
    wallThickness: WALL_THICKNESS,
    floorThickness: FLOOR_THICKNESS,
    ceilingThickness: CEILING_THICKNESS,
    baseboardHeight: 0.14,
    baseboardDepth: 0.035,
  },

  skylight: {
    width: 5.2,
    depth: 12.8,
    wellHeight: 0.48,
    louverCount: 7,
    louverThickness: 0.08,
    louverHeight: 0.28,
    glassThickness: 0.04,
  },

  wallMounts: {
    leftX: -HALF_WIDTH + FRAME_MOUNT_PROUD,
    rightX: HALF_WIDTH - FRAME_MOUNT_PROUD,
    northZ: -HALF_DEPTH + FRAME_MOUNT_PROUD,
    southZ: HALF_DEPTH - FRAME_MOUNT_PROUD,
    centerY: 2.05,
    frontRowZ: 3.6,
    backRowZ: -4.4,
    leftRotation: [0, Math.PI / 2, 0],
    rightRotation: [0, -Math.PI / 2, 0],
  },

  frame: {
    canvasWidth: 2.88,
    canvasHeight: 1.72,
    borderThickness: 0.085,
    borderDepth: 0.09,
    matPadding: 0.11,
    backingOffset: -0.02,
    canvasOffset: 0.022,
    plaqueOffsetY: -1.12,
    plaqueWidth: 0.72,
    plaqueHeight: 0.18,
    plaqueDepth: 0.016,
  },

  desk: {
    position: [0, 0, -0.6],
    rotation: [0, 0, 0],
    pedestalWidth: 1.48,
    pedestalHeight: 1.04,
    pedestalDepth: 0.86,
    plinthWidth: 1.62,
    plinthHeight: 0.08,
    plinthDepth: 1.0,
    topSlabThickness: 0.06,
    placardWidth: 0.92,
    placardHeight: 0.04,
    placardDepth: 0.54,
    placardTilt: 0.24,
    focusTargetY: 1.12,
  },

  colors: {
    background: '#f3efe7',
    fog: '#f3efe7',
    wall: '#f7f5f0',
    wallNorthAccent: '#efece4',
    ceiling: '#faf8f4',
    skylightWell: '#ffffff',
    skylightGlass: '#eef5ff',
    floor: '#e4ddd0',
    floorInlay: '#d2c9b8',
    baseboard: '#dfd8ca',
    deskBody: '#f3f0e8',
    deskTop: '#d8cfc0',
    deskPlacard: '#1e3a8a',
    frameIdle: '#26292e',
    frameMat: '#fbfaf7',
    plaque: '#ebe6dc',
    accentBlue: '#1e3a8a',
    accentEmerald: '#047857',
    skyLightColor: '#fffdf8',
    groundBounceColor: '#e6dfd3',
    sunColor: '#fffaf0',
  },

  materials: {
    wallRoughness: 0.9,
    floorRoughness: 0.58,
    floorMetalness: 0.04,
    frameRoughness: 0.36,
    frameMetalness: 0.18,
    deskRoughness: 0.48,
  },

  fog: {
    near: 18,
    far: 46,
  },

  lighting: {
    ambientIntensity: 1.15,
    hemisphereIntensity: 0.95,
    directionalIntensity: 1.65,
    directionalPosition: [4.5, 13, 5.5],
    shadowMapSize: 1024,
    shadowCameraBounds: 13,
    shadowCameraNear: 1,
    shadowCameraFar: 26,
    shadowBias: -0.0004,
    skylightFillIntensity: 0.65,
    skylightFillPosition: [0, 5.1, -0.5],
    exhibitSpotIdleIntensity: 0.55,
    exhibitSpotFocusedIntensity: 2.1,
    exhibitSpotAngle: 0.52,
    exhibitSpotPenumbra: 0.75,
    exhibitSpotDistance: 7.5,
    exhibitSpotOffsetUp: 2.15,
    exhibitSpotOffsetOut: 1.45,
  },
};
