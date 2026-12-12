'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useForm } from 'react-hook-form';
import { products, type Product } from '@/content/store';
import { pickupSchema, type PickupValues } from '@/lib/schemas';
import { Field, Honeypot } from '@/components/forms/Field';
import { FormSuccess } from '@/components/forms/FormSuccess';
import { ArrowIcon, CloseIcon } from '@/components/symbols/Icons';
import { PictureSlot } from '@/components/ui/PictureSlot';

type Cart = Record<string, number>;
const KEY = 'rm-cart';
const cad = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });
const bagPath = 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2';

function readCart(): Cart {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Cart) : {};
  } catch {
    return {};
  }
}

function priceText(p: Product) {
  return typeof p.price === 'number' ? cad.format(p.price) : p.price;
}

/**
 * Pooja store: product grid, a cart drawer (native <dialog>) and a pickup reservation. The cart is kept in
 * this browser only. Online checkout and payment arrive in phase 2; for now the store confirms by phone and
 * the order is paid at the counter.
 */
export function Store() {
  const [cart, setCartState] = useState<Cart | null>(null);
  // Before hydration (and on the server) the saved cart is unknown; read it once the browser is ready.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [added, setAdded] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const success = useRef<HTMLParagraphElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PickupValues>({ resolver: zodResolver(pickupSchema) });

  const current: Cart = cart ?? (hydrated ? readCart() : {});
  const setCart = (update: (c: Cart) => Cart) => {
    const next = update(current);
    setCartState(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable: the cart still works for this visit */
    }
  };
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => {
    if (done) success.current?.focus();
  }, [done]);

  const lines = products.filter((p) => current[p.id]);
  const count = lines.reduce((n, p) => n + (current[p.id] ?? 0), 0);
  const allPriced = lines.every((p) => typeof p.price === 'number');
  const total = lines.reduce((n, p) => n + (typeof p.price === 'number' ? p.price * (current[p.id] ?? 0) : 0), 0);
  const setQty = (id: string, q: number) =>
    setCart((c) => {
      const next = { ...c };
      if (q <= 0) delete next[id];
      else next[id] = Math.min(20, q);
      return next;
    });

  const cartButton = (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-haspopup="dialog"
      className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-saffron-600 px-5 font-semibold text-white transition-colors hover:bg-saffron-700"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d={bagPath} />
      </svg>
      Cart ({count})<span className="sr-only">{count === 1 ? ' item' : ' items'}</span>
    </button>
  );

  return (
    <>
      <div data-reveal="" className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-peach-50 px-6 py-5">
        <p className="text-ink-900">
          <strong>Order online, pick up at the mandir.</strong> Everything is also available at the store counter during
          mandir hours.
        </p>
        {cartButton}
      </div>
      <p role="status" className="sr-only">
        {added}
      </p>

      <ul data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,250px),1fr))] gap-5 p-0">
        {products.map((p) => (
          <li key={p.id} className="card-lift flex flex-col gap-2.5 rounded-3xl border border-[#F7ECE6] bg-white pb-5 text-center">
            <PictureSlot label="Product photo" src={p.photo?.src} alt={p.photo?.alt} className="aspect-square rounded-3xl !bg-peach-50" />
            <h3 className="px-3 text-[21px]">{p.name}</h3>
            <span className="font-semibold text-ink-900">{priceText(p)}</span>
            <button
              type="button"
              aria-label={`Add to cart: ${p.name}`}
              onClick={() => {
                setQty(p.id, (current[p.id] ?? 0) + 1);
                setAdded(`${p.name} added to cart.`);
              }}
              className="min-h-11 self-center rounded-full bg-forest-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-forest-700"
            >
              Add to cart
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="cart-title"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && setOpen(false)}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[440px] bg-white p-0 backdrop:bg-ink-900/50"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-6 py-5">
            <h2 id="cart-title" className="text-2xl">
              Your cart
            </h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close cart" className="grid size-11 place-items-center rounded-full bg-peach-50 text-ink-900 hover:bg-peach-100">
              <CloseIcon size={20} />
            </button>
          </div>
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5" data-lenis-prevent="">
            {done ? (
              <FormSuccess title="Reservation received" headingRef={success}>
                <p>The store will call you when your order is ready to pick up at the mandir. Pay at the store counter.</p>
              </FormSuccess>
            ) : lines.length === 0 ? (
              <p className="text-ink-500">Your cart is empty.</p>
            ) : (
              <>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {lines.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 rounded-[20px] bg-peach-25 p-3.5">
                      <div>
                        <div className="font-serif text-ink-900">{p.name}</div>
                        <div className="text-sm text-ink-500">{priceText(p)} each</div>
                      </div>
                      <div role="group" aria-label={`Quantity of ${p.name}`} className="flex items-center gap-1">
                        <button type="button" aria-label={`One fewer ${p.name}`} onClick={() => setQty(p.id, (current[p.id] ?? 0) - 1)} className="grid size-11 place-items-center rounded-full bg-white text-lg">
                          −
                        </button>
                        <output className="min-w-6 text-center font-bold">{current[p.id]}</output>
                        <button type="button" aria-label={`One more ${p.name}`} onClick={() => setQty(p.id, (current[p.id] ?? 0) + 1)} className="grid size-11 place-items-center rounded-full bg-white text-lg">
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex items-baseline justify-between border-t border-line pt-3">
                  <span className="font-semibold">Total</span>
                  <span className="font-serif text-xl text-ink-900">{allPriced ? cad.format(total) : '[PRICE]'}</span>
                </div>
                <form noValidate onSubmit={handleSubmit(() => { setDone(true); setCart(() => ({})); })} className="relative flex flex-col gap-3">
                  <h3 className="text-lg">Pick up at the mandir</h3>
                  <Field tone="field" label="Name" autoComplete="name" placeholder="Full name" error={errors.name?.message} {...register('name')} />
                  <Field tone="field" label="Phone" type="tel" autoComplete="tel" placeholder="905-000-0000" error={errors.phone?.message} {...register('phone')} />
                  <Field tone="field" label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
                  <Honeypot register={register('website')} />
                  <button type="submit" className="btn justify-center">
                    Reserve for pickup
                    <span className="ar">
                      <ArrowIcon />
                    </span>
                  </button>
                  <p className="text-sm text-ink-500">Pay at the store counter when you collect. Online payment is coming soon.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
