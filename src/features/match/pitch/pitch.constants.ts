import type { PitchZone } from './types';

export const PITCH = {
  WIDTH: 320,
  LENGTH: 576,
  WALL_HEIGHT: 10,
  WALL_THICKNESS: 2,
  MOAT_WIDTH: 40,
  PLOTT_RADIUS: 8,
  ZONE_COUNT: 8,
} as const;

const fixedZoom = 0.8 as number;

// From bottom (-Z) to top (+Z):
// score(40) + moat(40) + defence(110) + middle(98) + middle(98) + defence(110) + moat(40) + score(40) = 576
export const ZONES: readonly PitchZone[] = [
  { name: 'score-home',    height: 40 },
  { name: 'moat-home',     height: 40 },
  { name: 'defence-home',  height: 110 },
  { name: 'middle-home',   height: 98 },
  { name: 'middle-away',   height: 98 },
  { name: 'defence-away',  height: 110 },
  { name: 'moat-away',     height: 40 },
  { name: 'score-away',    height: 40 },
] as const;

export const CAMERA = {
  ZOOM_DEFAULT: fixedZoom,
  ZOOM_MIN: fixedZoom/2,
  ZOOM_MAX: fixedZoom*2,
  ZOOM_STEP: 0.1 as number,
  SCROLL_SPEED: 5 as number,
};
