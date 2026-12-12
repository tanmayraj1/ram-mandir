import Image from 'next/image';
import { cn } from '@/lib/cn';

interface PictureSlotProps {
  /** Text label from the design: says which photo belongs here. */
  label: string;
  src?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
  position?: string;
  /** Crop further into the image (e.g. to hide a flyer border). */
  zoom?: number;
  sizes?: string;
  priority?: boolean;
  parallax?: boolean;
  tone?: 'peach' | 'forest';
  className?: string;
  imgClassName?: string;
}

/**
 * Image with a design picture-slot fallback. With no `src`, renders a neutral tinted panel carrying the
 * slot label, so the layout matches the design until the temple supplies the photo.
 */
export function PictureSlot({
  label,
  src,
  alt,
  fit = 'cover',
  position,
  zoom,
  sizes = '(min-width: 1200px) 600px, 100vw',
  priority,
  parallax,
  tone = 'peach',
  className,
  imgClassName,
}: PictureSlotProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`${label} (photo to come)`}
        className={cn(
          'grid place-items-center p-4 text-center text-[15px] font-semibold',
          tone === 'forest' ? 'bg-forest-600 text-[#E7ECEA]' : 'bg-slot-2 text-slot-ink',
          className,
        )}
      >
        {label}
      </div>
    );
  }
  return (
    <div className={cn('relative overflow-hidden', fit === 'contain' && 'bg-peach-50', className)}>
      <Image
        src={src}
        alt={alt ?? label}
        fill
        sizes={sizes}
        priority={priority}
        data-parallax={parallax ? '' : undefined}
        className={cn(
          'zoom-img',
          fit === 'cover' ? 'object-cover' : 'object-contain p-3',
          parallax && 'scale-[1.18]',
          imgClassName,
        )}
        style={{
          ...(position ? { objectPosition: position } : {}),
          ...(zoom ? { scale: String(zoom), transformOrigin: position ?? '50% 50%' } : {}),
        }}
      />
    </div>
  );
}
