export interface Scene3DProps<O> {
  options: O;
  /** Called after the first frame is drawn, so the SVG can fade out underneath. */
  onReady: () => void;
}

export interface ChakraOptions {
  color: string;
  /** Degrees on X. */
  tilt: number;
  /** Idle spin: seconds per turn. */
  speed: number;
  /** Extra spin while the chakra crosses the viewport (240 degrees over its pass). */
  scroll?: boolean;
  /** Home hero: extra 180 degrees as the hero scrolls away. */
  hero?: boolean;
}

export type DiyaOptions = Record<string, never>;

export interface PetalOptions {
  /** Desktop petal count; halved below 768px. */
  count?: number;
}
