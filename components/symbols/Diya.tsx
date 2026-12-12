import { useId } from 'react';
import { Upgrade3D } from '@/components/three/Upgrade3D';

/** Brass diya with a flickering flame (design/Diya.dc.html). Placeholder and fallback for Diya3D. */
export function Diya({
  size = 160,
  className,
  three = false,
}: {
  size?: number;
  className?: string;
  /** Swap in the WebGL Diya3D after load, on capable devices (the SVG stays as fallback). */
  three?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const glow = `dyGlow${id}`;
  const brass = `dyBrass${id}`;
  const art = (
    <svg viewBox="0 0 160 160" className="size-full overflow-visible" style={{ transform: 'rotateX(14deg)' }}>
      <defs>
        <radialGradient id={glow} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FDBA74" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FDBA74" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={brass} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2C14E" />
          <stop offset="0.55" stopColor="#C98A1B" />
          <stop offset="1" stopColor="#8A5A0E" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="58" r="44" fill={`url(#${glow})`} />
      <ellipse cx="80" cy="140" rx="34" ry="6" fill="#000000" opacity="0.12" />
      <path d="M62 128h36l-6 10H68z" fill="#8A5A0E" />
      <path d="M70 112h20v16H70z" fill={`url(#${brass})`} />
      <path d="M28 92c0 14 22 24 52 24s52-10 52-24c-8 4-26 7-52 7s-44-3-52-7z" fill={`url(#${brass})`} />
      <path
        d="M28 92c8 4 26 7 52 7s44-3 52-7c-6-4-16-6-24-6l18-14c-8-2-22 6-30 10H52c-10 0-18 4-24 10z"
        fill="#E7B03E"
      />
      <ellipse cx="80" cy="91" rx="40" ry="7" fill="#7A4A08" opacity="0.55" />
      <path d="M118 84c4-2 8-2 10 0" stroke="#3B2405" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <g className="flick">
        <path d="M126 82c-10-8-12-22-2-40c4 14 14 22 10 34c-1 4-4 6-8 6z" fill="#F97316" />
        <path d="M126 80c-5-5-6-13-1-22c3 8 8 12 5 18c-1 3-2 4-4 4z" fill="#FDE047" />
      </g>
    </svg>
  );
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{ width: size, height: size, perspective: 700, pointerEvents: 'none', flex: 'none' }}
    >
      {three ? (
        <Upgrade3D kind="diya" options={{}}>
          {art}
        </Upgrade3D>
      ) : (
        art
      )}
    </div>
  );
}
