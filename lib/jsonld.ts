import { site } from '@/content/site';
import { isPlaceholder } from '@/content/placeholder';

/** JSON-LD for the temple (HinduTemple) and its charity (Organization). Placeholders are left out. */
export function organizationJsonLd() {
  const address = {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  };
  const geo =
    isPlaceholder(site.geo.lat) || isPlaceholder(site.geo.lng)
      ? undefined
      : { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng };
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'HinduTemple',
      name: site.name,
      url: site.url,
      telephone: site.phone.tel,
      email: site.email,
      address,
      ...(geo ? { geo } : {}),
      sameAs: Object.values(site.socials),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      logo: `${site.url}/images/logo/logo-square.jpeg`,
      email: site.email,
      telephone: site.phone.tel,
      address,
      founder: { '@type': 'Person', name: site.founder },
      sameAs: Object.values(site.socials),
    },
  ];
}
