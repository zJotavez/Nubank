export interface CalloutScreenPoint {
  x: number;
  y: number;
  visible: boolean;
}

export interface CalloutAnchorMap {
  backShell: CalloutScreenPoint;
  nfcCore: CalloutScreenPoint;
  frontBase: CalloutScreenPoint;
  chip: CalloutScreenPoint;
  contactless: CalloutScreenPoint;
  nuLogo: CalloutScreenPoint;
  mastercard: CalloutScreenPoint;
}

export interface HeroSceneState {
  /** Normalized scroll progress inside Section 1 [0..1] */
  progress: number;
  /** Intro lift progress after purple curtain wipes up [0..1] */
  intro: number;
  /** Exploded disassembly factor [0..1]: 0 = assembled solid card, 1 = full-page exploded showcase */
  explode: number;
  /** Progressive individual component pop/lock factors [0..1]: 0 = locked flush, 1 = lifted & separated */
  popChip: number;
  popContactless: number;
  popNuLogo: number;
  popMastercard: number;
  popBackStripe: number;
  /** Opacity of floating 3D callout pills [0..1] */
  calloutOpacity: number;
  /** Card Euler rotations in radians */
  rotationY: number;
  rotationX: number;
  rotationZ: number;
  /** 0 = desktop right stage, 1 = exact viewport horizontal center */
  centerGlide: number;
  /** Extra horizontal offset in Three.js units */
  cardOffsetX: number;
  /** Vertical positional offset in Three.js units */
  cardOffsetY: number;
  /** Dynamic scale multiplier */
  cardScale: number;
  /** Overall card canvas visibility [0..1] */
  cardOpacity: number;
  /** Motion-echo ghost trail strength [0..1] */
  echoStrength: number;
  /** Climax studio specular center light flare [0..1] */
  specularFlare: number;
  /** Sweeping light horizontal phase [-1..1] */
  specularSweep: number;
  /** Normalized pointer coordinates [-1..1] */
  pointerX: number;
  pointerY: number;
}

export function createInitialHeroState(): HeroSceneState {
  return {
    progress: 0,
    intro: 0,
    explode: 0,
    popChip: 0,
    popContactless: 0,
    popNuLogo: 0,
    popMastercard: 0,
    popBackStripe: 0,
    calloutOpacity: 0,
    rotationY: -0.22,
    rotationX: 0.08,
    rotationZ: -0.17,
    centerGlide: 0,
    cardOffsetX: 0,
    cardOffsetY: 0,
    cardScale: 0.9,
    cardOpacity: 1,
    echoStrength: 0.72,
    specularFlare: 0,
    specularSweep: -0.6,
    pointerX: 0,
    pointerY: 0,
  };
}
