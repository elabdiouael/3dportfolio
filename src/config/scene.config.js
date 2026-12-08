const HOUSE_WIDTH = 22.0;
const HOUSE_DEPTH = 24.0;
const PATIO_WIDTH = 11.2;
const PATIO_DEPTH = 11.6;

const DOUBLE_HEIGHT = 6.2;
const WING_HEIGHT = 4.3;
const MEZZANINE_Y = 2.75;
const MEZZANINE_SLAB = 0.2;

const WALL_THICKNESS = 0.36;
const FLOOR_THICKNESS = 0.4;
const CEILING_THICKNESS = 0.32;

const HALF_HOUSE_W = HOUSE_WIDTH / 2; // 11.0
const HALF_HOUSE_D = HOUSE_DEPTH / 2; // 12.0
const HALF_PATIO_W = PATIO_WIDTH / 2; // 5.6
const HALF_PATIO_D = PATIO_DEPTH / 2; // 5.8

const FRAME_MOUNT_PROUD = 0.045;

export const SCENE_CONFIG = {
  dpr: [1, 2],
  cameraFov: 64,
  cameraNear: 0.1,
  cameraFar: 130,

  room: {
    width: HOUSE_WIDTH,
    depth: HOUSE_DEPTH,
    height: DOUBLE_HEIGHT,
    wingHeight: WING_HEIGHT,
    halfWidth: HALF_HOUSE_W,
    halfDepth: HALF_HOUSE_D,
    patioHalfWidth: HALF_PATIO_W,
    patioHalfDepth: HALF_PATIO_D,
    wallThickness: WALL_THICKNESS,
    floorThickness: FLOOR_THICKNESS,
    ceilingThickness: CEILING_THICKNESS,
    baseboardHeight: 0.14,
    baseboardDepth: 0.03,
  },

  mezzanine: {
    floorY: MEZZANINE_Y,
    slabThickness: MEZZANINE_SLAB,
    deckMinX: -3.2,
    deckMaxX: HALF_PATIO_W,
    deckMinZ: -HALF_HOUSE_D,
    deckMaxZ: -6.8,
    landingMinX: -HALF_PATIO_W,
    landingMaxX: -3.2,
    landingMinZ: -HALF_HOUSE_D,
    landingMaxZ: -9.8,
    railHeight: 1.04,
    stairMinX: -5.15,
    stairMaxX: -3.3,
    stairStartZ: -5.6,
    stairEndZ: -9.8,
    stepCount: 16,
  },

  skylight: {
    width: 6.2,
    depth: 7.4,
    wellHeight: 0.46,
    louverCount: 9,
    louverThickness: 0.09,
    louverHeight: 0.24,
    glassThickness: 0.04,
  },

  salon: {
    centerZ: 8.9,
    minZ: HALF_PATIO_D,
    maxZ: HALF_HOUSE_D,
    benchDepth: 1.05,
    seatHeight: 0.46,
    woodBaseHeight: 0.18,
    mattressHeight: 0.28,
    backrestHeight: 0.44,
    tableSize: [2.1, 0.38, 1.25],
    rugSize: [7.6, 4.4],
  },

  wallMounts: {
    leftX: -HALF_HOUSE_W + FRAME_MOUNT_PROUD,
    rightX: HALF_HOUSE_W - FRAME_MOUNT_PROUD,
    northZ: -HALF_HOUSE_D + FRAME_MOUNT_PROUD,
    southZ: HALF_HOUSE_D - FRAME_MOUNT_PROUD,
    centerY: 2.08,
    frontRowZ: 3.35,
    backRowZ: -3.35,
    leftRotation: [0, Math.PI / 2, 0],
    rightRotation: [0, -Math.PI / 2, 0],
  },

  frame: {
    canvasWidth: 2.76,
    canvasHeight: 1.66,
    borderThickness: 0.085,
    borderDepth: 0.09,
    matPadding: 0.11,
    backingOffset: -0.02,
    canvasOffset: 0.022,
    plaqueOffsetY: -1.09,
    plaqueWidth: 0.72,
    plaqueHeight: 0.18,
    plaqueDepth: 0.016,
  },

  desk: {
    position: [0, 0, 0.2],
    rotation: [0, 0, 0],
    pedestalWidth: 1.72,
    pedestalHeight: 0.96,
    pedestalDepth: 0.92,
    plinthWidth: 1.86,
    plinthHeight: 0.08,
    plinthDepth: 1.06,
    topSlabThickness: 0.07,
    placardWidth: 0.94,
    placardHeight: 0.04,
    placardDepth: 0.56,
    placardTilt: 0.22,
    focusTargetY: 1.12,
  },

  colors: {
    background: '#dce8f5',
    fog: '#ebe5d8',
    wall: '#f6f1e7',
    wallWarmAccent: '#ede4d3',
    wallArchTrim: '#dfd3be',
    ceiling: '#faf7f0',
    cedarWood: '#8b5a36',
    cedarDark: '#633d22',
    oakLight: '#b98b60',
    brass: '#c59b48',
    zelligeEmerald: '#065f46',
    zelligeBlue: '#1e3a8a',
    terracotta: '#b85d3b',
    linenCurtain: '#fcfaf4',
    skylightGlass: '#eef6ff',
    floor: '#e7dfd1',
    floorInlay: '#c69f59',
    baseboard: '#d5c7b2',
    deskBody: '#efe8da',
    deskTop: '#8b5a36',
    frameIdle: '#3a291c',
    frameMat: '#fbfaf6',
    plaque: '#e6dccb',
    accentBlue: '#1e3a8a',
    accentEmerald: '#047857',
    skyLightColor: '#fffcf4',
    groundBounceColor: '#e2d5c1',
    sunColor: '#fff5e0',
    exteriorGround: '#dcd2c0',
    exteriorGrass: '#6e8b5e',
    oliveFoliage: '#5d764c',
    cypressFoliage: '#3f5a36',
  },

  materials: {
    wallRoughness: 0.88,
    floorRoughness: 0.46,
    floorMetalness: 0.05,
    woodRoughness: 0.52,
    frameRoughness: 0.38,
    frameMetalness: 0.14,
    deskRoughness: 0.44,
  },

  fog: {
    near: 28,
    far: 92,
  },

  lighting: {
    ambientIntensity: 0.95,
    hemisphereIntensity: 0.9,
    directionalIntensity: 2.1,
    directionalPosition: [11, 17, 9],
    shadowMapSize: 2048,
    shadowCameraBounds: 14.5,
    shadowCameraNear: 1,
    shadowCameraFar: 44,
    shadowBias: -0.0003,
    skylightFillIntensity: 0.85,
    skylightFillPosition: [0, 5.6, 0],
    salonWarmIntensity: 0.75,
    salonWarmPosition: [0, 3.4, 9.0],
    exhibitSpotIdleIntensity: 0.65,
    exhibitSpotFocusedIntensity: 2.3,
    exhibitSpotAngle: 0.54,
    exhibitSpotPenumbra: 0.78,
    exhibitSpotDistance: 8.0,
    exhibitSpotOffsetUp: 1.95,
    exhibitSpotOffsetOut: 1.5,
  },
};
