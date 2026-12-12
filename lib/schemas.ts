import { z } from 'zod';

/**
 * Form schemas shared by the client (React Hook Form) and, later, the server actions that email
 * admin@rammandir.ca. Phase 1 only validates on the client and shows a success state.
 */
const phone = z
  .string()
  .trim()
  .min(1, 'Enter a phone number.')
  .refine((v) => v.replace(/\D/g, '').length >= 10, 'Enter a 10-digit phone number.');
const email = z.string().trim().min(1, 'Enter an email address.').pipe(z.email('Enter a valid email address.'));
/** Honeypot: must stay empty. */
const trap = z.string().max(0).optional();

export const enrollSchema = z.object({
  mode: z.enum(['mandir', 'online']),
  student: z.string().trim().min(2, "Enter the student's name."),
  age: z.coerce.number<number>('Enter the age as a number.').int().min(3, 'Enter an age of 3 or older.').max(110, 'Enter a valid age.'),
  email,
  phone,
  website: trap,
});
export type EnrollValues = z.input<typeof enrollSchema>;

export const contactSchema = z.object({
  first: z.string().trim().min(1, 'Enter your first name.'),
  last: z.string().trim().min(1, 'Enter your last name.'),
  phone,
  email,
  message: z.string().trim().min(5, 'Write a short message.'),
  website: trap,
});
export type ContactValues = z.input<typeof contactSchema>;

export const ticketSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.'),
  email,
  phone,
  people: z.number().int().min(1).max(20),
  website: trap,
});
export type TicketValues = z.input<typeof ticketSchema>;

export const prayerSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.'),
  email,
  request: z.string().trim().min(3, 'Write your prayer request.'),
  website: trap,
});
export type PrayerValues = z.input<typeof prayerSchema>;

export const bookingSchema = z.object({
  service: z.string().min(1, 'Choose a puja or sanskar.'),
  name: z.string().trim().min(2, 'Enter your name.'),
  phone,
  email,
  date: z.string().min(1, 'Choose a preferred date.'),
  notes: z.string().trim().optional(),
  website: trap,
});
export type BookingValues = z.input<typeof bookingSchema>;

export const hallSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.'),
  phone,
  email,
  eventType: z.string().min(1, 'Choose an event type.'),
  date: z.string().min(1, 'Choose a date.'),
  guests: z.string().trim().optional(),
  website: trap,
});
export type HallValues = z.input<typeof hallSchema>;

export const pledgeSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.'),
  email,
  website: trap,
});
export type PledgeValues = z.input<typeof pledgeSchema>;
