import type { CSSProperties } from 'react';
import { Upgrade3D } from '@/components/three/Upgrade3D';
import { CHAKRA_DOTS, CHAKRA_SPOKES, CHAKRA_TEETH } from './chakra-paths';

export interface ChakraProps {
  /** Width and height in px, or any CSS length. */
  size: number | string;
  color?: string;
  opacity?: number;
  /** Tilt on X in degrees. */
  tilt?: number;
  /** Idle spin: seconds per turn. */
  speed?: number;
  /** Adds scroll-linked spin on top of the idle spin. */
  scroll?: boolean;
  /** Large faint background chakras drift in y and rotation with scroll. */
  drift?: boolean;
  /** Home hero: rotates faster on scroll. */
  hero?: boolean;
  /** Swap in the WebGL SudarshanChakra3D after load, on capable devices (the SVG stays as fallback). */
  three?: boolean;
  className?: string;
  style?: CSSProperties;
}

function Face({ back }: { back?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute inset-0 size-full"
      style={back ? { transform: 'translateZ(-10px)', opacity: 0.45, filter: 'brightness(0.55)' } : undefined}
      fill="currentColor"
    >
      <path d={CHAKRA_TEETH} />
      <circle cx="100" cy="100" r="82" fill="none" stroke="currentColor" strokeWidth={back ? 6 : 5} />
      {!back && (
        <>
          <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeWidth="2.5" />
          {CHAKRA_DOTS.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" />
          ))}
          <path d={CHAKRA_SPOKES} />
          <circle cx="100" cy="100" r="18" />
          <circle cx="100" cy="100" r="8" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

/**
 * Static Sudarshan chakra with CSS 3D tilt and idle spin (design/Chakra.dc.html).
 * This is the placeholder and permanent fallback for SudarshanChakra3D. Decorative only.
 */
export function Chakra({
  size,
  color = '#D63F0B',
  opacity = 1,
  tilt = 0,
  speed = 60,
  scroll = false,
  drift = false,
  hero = false,
  three = false,
  className,
  style,
}: ChakraProps) {
  const px = typeof size === 'number' ? `${size}px` : size;
  const svg = (
    <div className="size-full" style={{ transform: `rotateX(${tilt}deg)`, transformStyle: 'preserve-3d' }}>
      <div
        className="size-full"
        data-chakra-scroll={scroll ? '' : undefined}
        data-hero-chakra={hero ? '' : undefined}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="spin relative size-full"
          style={{ transformStyle: 'preserve-3d', animationDuration: `${speed}s` }}
        >
          <Face back />
          <Face />
        </div>
      </div>
    </div>
  );
  return (
    <div
      aria-hidden="true"
      className={className}
      data-drift={drift ? '' : undefined}
      style={{ width: px, height: px, perspective: 900, opacity, color, pointerEvents: 'none', ...style }}
    >
      {three ? (
        <Upgrade3D kind="chakra" options={{ color, tilt, speed, scroll, hero }}>
          {svg}
        </Upgrade3D>
      ) : (
        svg
      )}
    </div>
  );
}
