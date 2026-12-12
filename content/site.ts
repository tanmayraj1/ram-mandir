export const site = {
  name: "Mississauga's Ram Mandir",
  shortName: 'Ram Mandir',
  city: 'Mississauga',
  url: 'https://rammandir.ca',
  description:
    "One of Canada's premier Hindu temples, serving families from India, Fiji, Mauritius, South Africa, Guyana and Trinidad for over 24 years.",
  founder: 'Pt. Roopnauth Sharma',
  founderTitle: 'Founder and Spiritual Leader',
  yearsOfService: '24+',
  charityNumber: '[CHARITY REG. NO.]',
  address: {
    street: '270 Export Boulevard',
    streetShort: '270 Export Blvd',
    city: 'Mississauga',
    region: 'ON',
    postalCode: 'L5S 1Y9',
    country: 'CA',
    full: '270 Export Boulevard, Mississauga, ON L5S 1Y9',
    short: '270 Export Blvd, Mississauga, ON L5S 1Y9',
  },
  /** Map point for JSON-LD and the map embed; to be supplied. */
  geo: { lat: '[LATITUDE]', lng: '[LONGITUDE]' },
  phone: { display: '905-696-8886', tel: '+19056968886', officeExt: '0' },
  email: 'admin@rammandir.ca',
  socials: {
    x: 'https://twitter.com/mississaugaram',
    facebook: 'https://facebook.com/mississaugarammandir',
    instagram: 'https://instagram.com/mississaugarammandir',
    youtube: 'https://www.youtube.com/c/MississaugaRamMandir',
  },
  youtube: {
    channel: 'https://www.youtube.com/c/MississaugaRamMandir',
    liveVideoId: 'sNwPTtB9eU4',
  },
  /** Phase 1: static. Phase 2: read from the admin live-stream toggle. */
  isLive: false,
  kindPathUrl: 'https://www.kind-path.org/give/mississauga-s-ram-mandir',
  kindPathDonorPortalUrl: '[KINDPATH_DONOR_PORTAL_URL]',
  paymentGatewayUrl: '[PAYMENT_GATEWAY_LINK]',
  givingNote: 'Secure giving by KindPath. Your official tax receipt is emailed automatically.',
  congregationOrigins: ['India', 'Fiji', 'Mauritius', 'South Africa', 'Guyana', 'Trinidad'],
  majorFestivals: [
    'Maha Shivratri',
    'Holi',
    'Hanuman Jayanti',
    'Navratri',
    'Ram Navami',
    'Krishna Janmashtami',
    'Diwali',
  ],
  parking: '[PARKING DETAILS]',
  openingHours: '[OPENING HOURS OUTSIDE AARTI TIMES]',
} as const;

export type Site = typeof site;
