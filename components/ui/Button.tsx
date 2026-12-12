import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { ArrowIcon } from '@/components/symbols/Icons';

type Variant = 'primary' | 'outline' | 'on-dark' | 'white';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Show the white circle with the diagonal arrow (default for primary and outline). */
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  external?: boolean;
  'aria-label'?: string;
}

const variantClass: Record<Variant, string> = {
  primary: '',
  outline: 'btn-outline',
  'on-dark': 'btn-dark',
  white: 'btn-white',
};

/** Pill button link: label then a 34px white circle holding the arrow. */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  arrow = variant !== 'on-dark',
  icon,
  className,
  external,
  ...rest
}: ButtonLinkProps) {
  const isExternal = external ?? /^https?:/.test(href);
  const content = (
    <>
      {icon}
      {children}
      {arrow && (
        <span className="ar">
          <ArrowIcon />
        </span>
      )}
    </>
  );
  const cls = cn('btn', variantClass[variant], !arrow && 'pr-[22px]', className);
  if (isExternal || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={cls} {...(isExternal ? { rel: 'noopener' } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}
