'use client';

import dynamic from 'next/dynamic';
import { useRef, useState, type ReactNode } from 'react';

const LiveDialog = dynamic(() => import('./LiveDialog').then((m) => m.LiveDialog), { ssr: false });

/**
 * A button that opens the live stream in a full-screen modal. The dialog code and the YouTube iframe
 * only load when the visitor shows intent (lite embed), so they cost nothing on page load.
 */
export function LiveModalButton({
  className,
  children,
  label,
}: {
  className?: string;
  children: ReactNode;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={btn}
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        onPointerEnter={() => setReady(true)}
        onFocus={() => setReady(true)}
        onClick={() => {
          setReady(true);
          setOpen(true);
        }}
        className={className}
      >
        {children}
      </button>
      {ready && (
        <LiveDialog
          open={open}
          onClose={() => {
            setOpen(false);
            btn.current?.focus();
          }}
        />
      )}
    </>
  );
}
