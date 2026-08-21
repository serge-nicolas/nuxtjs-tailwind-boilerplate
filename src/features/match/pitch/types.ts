export interface PitchZone {
  name: string;
  height: number;
}

export interface PitchConfig {
  width: number;
  length: number;
  wallHeight: number;
  wallThickness: number;
  moatWidth: number;
  plottRadius: number;
  zones: readonly PitchZone[];
}
