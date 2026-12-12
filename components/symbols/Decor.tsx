import { useId } from 'react';

/** Marigold toran garland along the top edge of the inner page hero. */
export function Toran({ className }: { className?: string }) {
  const id = `toran${useId().replace(/:/g, '')}`;
  return (
    <svg aria-hidden="true" width="100%" height="40" className={className}>
      <defs>
        <pattern id={id} width="48" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 4 Q24 30 48 4" fill="none" stroke="#166534" strokeWidth="1.5" />
          <circle cx="2" cy="5" r="5" fill="#F59E0B" />
          <circle cx="12" cy="13" r="5" fill="#EA580C" />
          <circle cx="24" cy="17" r="5" fill="#F59E0B" />
          <circle cx="36" cy="13" r="5" fill="#EA580C" />
          <path d="M24 22v6" stroke="#166534" strokeWidth="2" />
          <path d="M24 28c-4 3-4 7 0 10c4-3 4-7 0-10z" fill="#22863A" />
        </pattern>
      </defs>
      <rect width="100%" height="40" fill={`url(#${id})`} />
    </svg>
  );
}

/** Faint temple shikhara silhouette. */
export function TempleSilhouette({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 240" fill="#FFFFFF" className={className} style={style}>
      <path d="M300 6v26" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M300 6l22 7-22 7z" />
      <circle cx="300" cy="34" r="6" />
      <path d="M300 40c30 40 45 80 52 130H248c7-50 22-90 52-130z" />
      <circle cx="190" cy="84" r="4" />
      <path d="M190 90c16 22 24 50 28 80h-56c4-30 12-58 28-80z" />
      <circle cx="410" cy="84" r="4" />
      <path d="M410 90c16 22 24 50 28 80h-56c4-30 12-58 28-80z" />
      <path d="M218 170q15-30 30 0zM352 170q15-30 30 0z" />
      <path d="M120 170h360v16H120zM100 188h400v12H100zM80 202h440v12H80z" />
    </svg>
  );
}

/** White wave bottom edge used under dark heroes. */
export function WaveEdge({ fill = '#FFFFFF' }: { fill?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-[-1px] left-0 h-[48px] w-full sm:h-[80px]"
    >
      <path d="M0 80V46C240 6 480 6 720 40s480 40 720 6v34z" fill={fill} />
    </svg>
  );
}

/** Temple emblem drawn in the header badge until the official transparent logo arrives. */
export function TempleEmblem({
  size = 46,
  color = '#FFFFFF',
  door = '#D63F0B',
  className,
}: {
  size?: number;
  color?: string;
  door?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill={color} aria-hidden="true" className={className}>
      <path d="M24 2v8" stroke={color} strokeWidth="1.5" />
      <path d="M24 2l8 2.6-8 2.6z" fill="#FDE68A" />
      <circle cx="24" cy="12" r="2.2" />
      <path d="M24 14c6 7 8.5 14 9.5 22h-19C15.5 28 18 21 24 14z" />
      <path d="M10 36h28v4H10zM7 41h34v4H7z" />
      <path d="M21 45v-5.5a3 3 0 0 1 6 0V45z" fill={door} />
    </svg>
  );
}
