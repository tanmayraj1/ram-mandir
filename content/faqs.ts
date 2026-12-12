export interface Faq {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export const homeFaqs: Faq[] = [
  {
    q: 'How can I donate and get a tax receipt?',
    a: 'Donate online through our secure giving page and an official receipt is emailed automatically. You can also give at the front office by bank card, credit card, cash, cheque or e-transfer to admin@rammandir.ca.',
  },
  {
    q: 'What are the daily aarti timings?',
    a: 'Morning aarti is at 8:00 AM, afternoon aarti at 12:00 PM and evening aarti at 8:00 PM. See the full weekly schedule for special pujas.',
    link: { href: '/worship/timings', label: 'Full weekly schedule' },
  },
  {
    q: 'How do I register my child for classes?',
    a: 'Choose a class on the Courses page and enroll online. Online students receive a Google Meet link for each session.',
    link: { href: '/courses', label: 'See the courses' },
  },
  {
    q: 'Can I book the banquet hall?',
    a: 'Yes. The hall has a stage, sound system, mandap and bridal room. Send a booking request or call 905-696-8886.',
    link: { href: '/facilities', label: 'Banquet hall details' },
  },
  {
    q: 'Where can ashes be immersed?',
    a: 'There are five sites approved by the Hindu Federation. See Disposition of Ashes for directions.',
    link: { href: '/facilities#ashes', label: 'Disposition of Ashes' },
  },
];
