import { brand, contactLinks } from './site';

export const enquiryFields = {
  fullName: 120,
  organisation: 160,
  message: 1000,
} as const;

export const enquiryTypes = [
  'General enquiry',
  'Looking for a product or service',
  'Supplier enquiry',
  'Business partnership',
  'Other',
] as const;

export function makeEnquiryUrl(fullName: string, organisation: string, category: string, message: string) {
  const text = [
    `Hello ${brand.name},`,
    '',
    'I would like to make an enquiry.',
    '',
    `Name: ${fullName.trim()}`,
    `Business: ${organisation.trim() || 'Not specified'}`,
    `Enquiry Type: ${category}`,
    '',
    'Message:',
    message.trim(),
    '',
    `Sent via ${brand.name} website.`,
  ].join('\n');

  return `${contactLinks.whatsapp}?text=${encodeURIComponent(text.toWellFormed?.() ?? text)}`;
}
