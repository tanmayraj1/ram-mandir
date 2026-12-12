import type { Placeholder } from './placeholder';
import { site } from './site';

/** Funds on the KindPath giving page (content.md), with the design's one-line descriptions. */
export const donateFunds = [
  { name: 'Building Fund', line: 'The Mandir Expansion Project' },
  { name: 'General Fund', line: 'Worship, festivals and programs' },
  { name: 'Jalaram Bapa Bhojan', line: 'Sponsor the satsang bhojan' },
] as const;

export const donateIntro =
  "Your gift supports daily worship, festivals, classes, seniors and the mandir's expansion. Every online gift receives an official tax receipt by email.";

export const secureNote =
  "Secure giving by KindPath. Card details are entered on the payment provider's page. Official receipt emailed automatically.";

export const donationQr: { src?: string; alt: string } = {
  // QR image to be supplied by the temple.
  src: undefined,
  alt: "QR code that opens the mandir's KindPath giving page",
};

export const membership: { tiers: Placeholder | string; signupUrl: Placeholder | string } = {
  tiers: '[Membership tiers to be confirmed.]',
  signupUrl: '[MEMBERSHIP_SIGNUP_URL]',
};

export const eTransferEmail = site.email;
