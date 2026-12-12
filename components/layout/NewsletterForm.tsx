'use client';

import { useState } from 'react';

/**
 * Newsletter sign-up. Phase 1 validates on the client and shows a confirmation; the server action that
 * stores the address and emails admin@rammandir.ca arrives with the forms work.
 */
export function NewsletterForm() {
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem('email') as HTMLInputElement;
        setState(input.validity.valid && input.value ? 'done' : 'error');
      }}
      className="flex flex-col gap-2"
    >
      <div className="flex flex-wrap gap-2 rounded-full bg-white p-[5px]">
        <label htmlFor="ft-email" className="sr-only">
          Email address
        </label>
        <input
          id="ft-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          aria-invalid={state === 'error'}
          aria-describedby="ft-email-msg"
          className="min-h-11 min-w-0 flex-[1_1_110px] rounded-full border-0 px-4 text-[15px] text-ink-900 placeholder:text-ink-500"
        />
        <button
          type="submit"
          className="min-h-11 flex-none rounded-full bg-saffron-600 px-4 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-saffron-700"
        >
          Subscribe
        </button>
      </div>
      <p id="ft-email-msg" role="status" className="min-h-6 text-sm text-footer-muted">
        {state === 'error' && 'Please enter a valid email address.'}
        {state === 'done' && 'Thank you. Watch your inbox for festival dates and updates.'}
      </p>
    </form>
  );
}
