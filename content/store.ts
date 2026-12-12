import type { Placeholder } from './placeholder';

export interface Product {
  id: string;
  name: string;
  /** CAD, or a placeholder until the store confirms. */
  price: Placeholder | number;
  photo?: { src: string; alt: string };
}

export const storeNote = '[Product list and prices to be confirmed by the store. Product photos: drop in the store’s own photos.]';
export const storeHours: Placeholder | string = '[STORE HOURS]';

/** Products from the design; names and prices to confirm with the store. */
export const products: Product[] = [
  { id: 'samagri-kit', name: 'Puja samagri kit', price: '[PRICE]' },
  { id: 'brass-diya', name: 'Brass diya', price: '[PRICE]' },
  { id: 'agarbatti', name: 'Agarbatti', price: '[PRICE]' },
  { id: 'puja-thali', name: 'Puja thali', price: '[PRICE]' },
  { id: 'murti', name: 'Murti', price: '[PRICE]' },
  { id: 'hanuman-chalisa-book', name: 'Hanuman Chalisa book', price: '[PRICE]' },
  { id: 'kalash', name: 'Kalash', price: '[PRICE]' },
  { id: 'rudraksha-mala', name: 'Rudraksha mala', price: '[PRICE]' },
];
