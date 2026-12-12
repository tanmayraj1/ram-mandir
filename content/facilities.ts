import type { Placeholder } from './placeholder';

export const hall = {
  intro: 'Located inside the mandir, the banquet hall hosts weddings and religious and social events.',
  amenities: ['Stage', 'Microphone and sound system', 'Tables and chairs', 'Mandap and decorations', 'Food warmer', 'Bridal room'],
  capacity: '[GUESTS]' as Placeholder | string,
  rate: '[RATE]' as Placeholder | string,
  rules: '[Hall rules to confirm]' as Placeholder | string,
  photos: {
    main: { src: '/images/hall/hall-08.jpeg', alt: 'The banquet hall set for a wedding, with a decorated mandap and an aisle of flowers' },
    mandap: { src: '/images/hall/hall-04.jpg', alt: 'A lilac and white mandap with pink flowers on the hall stage' },
    stage: { src: '/images/hall/hall-01.jpg', alt: 'The hall stage dressed with peach drapes, flowers and two gold chairs' },
  },
} as const;

/** Five sites approved by the Hindu Federation (content.md). */
export const ashesSites = [
  {
    name: 'Peak Trail Open Space, Pickering',
    text: 'Bottom of Squires Beach Road, adopted by Devi Mandir. From the 401, exit Brock Road south, left on Bayly Street, right on Squires Beach Road, then left at its end. Park in the lot, find the AUM sign and take the gravel ramp down to the lake.',
  },
  {
    name: 'Lake Ontario by boat',
    text: 'Arranged with Harbourfront Centre Sailing and Power Boating, 275 Queens Quay West, Toronto, M5V 1A2. Call 416-203-3000 to arrange.',
    phone: '+14162033000',
  },
  {
    name: 'Half Moon Valley Trail, Bronte Creek',
    text: 'Bronte Creek Provincial Park, 1219 Burloak Drive, Oakville. From the QEW take Burloak Drive north; the entrance is about 1 km on the right. Go to parking lot F and follow the signs to Half Moon Trail.',
  },
  {
    name: 'McNab Park, Norval',
    text: 'Highway 7 and Noble Street, Halton Hills. From the 401, exit Winston Churchill Road north, right onto Highway 7, left at Noble Street. Very small, few parking spots and no amenities; suits small private ceremonies.',
  },
  {
    name: 'Ontario Khalsa Darbar',
    text: '7080 Dixie Road, Mississauga, L5S 1B7. From Highway 427 go east on Derry Road to Dixie Road, turn left, make a U-turn, then turn right into the parking lot. Call 905-670-3311 ahead to register.',
    phone: '+19056703311',
  },
] as const;

export const ashesRules: Placeholder | string = '[Site rules to be added by the mandir office.]';
