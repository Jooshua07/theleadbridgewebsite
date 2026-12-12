import settings from '../../brief/site-config.json';

export const { brand, contact, previewNoindex, siteUrl } = settings;

export const routes = [
  { href: '/', label: 'Home' },
  { href: '/about-us/', label: 'About Us' },
  { href: '/what-we-do/', label: 'What We Do' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const contactLinks = {
  whatsapp: `https://wa.me/${contact.whatsappDigits}`,
  email: `mailto:${contact.email}`,
  facebook: contact.facebook,
};

type ShareImage = { path: string; type: string; width: number; height: number; alt: string };

// Set after approval. Only an approved absolute social image URL is published.
export function getApprovedShareImage(): ShareImage | null {
  return null;
}
