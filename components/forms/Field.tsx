'use client';

import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cn } from '@/lib/cn';

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  /** Background of the control: white on peach panels, grey on white. */
  tone?: 'white' | 'field';
  as?: 'input' | 'textarea' | 'select';
  rows?: number;
  children?: ReactNode;
  className?: string;
  ref?: Ref<HTMLInputElement & HTMLTextAreaElement & HTMLSelectElement>;
}

type Props = FieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'ref' | 'className' | 'children'>;

/**
 * Labelled form control for React Hook Form (spread `register(name)` onto it). Error and hint text are tied
 * to the control with aria-describedby; invalid controls carry aria-invalid.
 */
export function Field({
  label,
  error,
  hint,
  tone = 'white',
  as = 'input',
  rows = 4,
  children,
  className,
  ref,
  ...rest
}: Props) {
  const id = useId();
  const msg = `${id}-msg`;
  const describedBy = error || hint ? msg : undefined;
  const control = cn(
    'w-full border-0 px-[18px] text-[15px] text-ink-900 placeholder:text-ink-500',
    tone === 'white' ? 'bg-white' : 'bg-field',
    as === 'textarea' ? 'min-h-28 rounded-[20px] py-3' : 'min-h-12 rounded-full',
    error && 'outline-2 -outline-offset-2 outline-saffron-700',
  );
  const common = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: control,
    ref: ref as never,
  };
  return (
    <div className={cn('flex flex-col gap-1.5 text-sm font-medium text-ink-900', className)}>
      <label htmlFor={id}>{label}</label>
      {as === 'textarea' ? (
        <textarea rows={rows} {...common} {...(rest as object)} />
      ) : as === 'select' ? (
        <select {...common} {...(rest as object)}>
          {children}
        </select>
      ) : (
        <input {...common} {...rest} />
      )}
      {(error || hint) && (
        <p id={msg} role={error ? 'alert' : undefined} className={cn('text-[13px] font-normal', error ? 'text-saffron-800' : 'text-ink-500')}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

/** Visually hidden honeypot. Real people never fill it; the server action rejects submissions that do. */
export function Honeypot({ register }: { register: object }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" tabIndex={-1} autoComplete="off" {...register} />
      </label>
    </div>
  );
}
