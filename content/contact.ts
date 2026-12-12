/**
 * Links across the site send visitors to /contact?topic=... ; the message box starts with the matching line
 * so the office knows what the enquiry is about. Visitors can edit or clear it.
 */
export const contactTopics: Record<string, string> = {
  hall: "I'd like to ask about booking the banquet hall. Date: , number of guests: .",
  ashes: "I'd like to ask about a ceremony for the disposition of ashes.",
  store: 'I have a question about the pooja store.',
  volunteer: "I'd like to volunteer at the mandir.",
  youth: "I'd like to join the Youth Group.",
  seniors: "I'd like to register a senior for the seniors program.",
  care: "I'd like to request a spiritual care session.",
  shaadi: "I'd like to register for the Shaadi and Matrimonial program.",
};
