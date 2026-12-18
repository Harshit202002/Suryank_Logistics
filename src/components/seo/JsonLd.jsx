import { siteConfig } from '@/data/site';

export default function JsonLd() {
  const { name, url, description, contact } = siteConfig;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LogisticsService',
        '@id': `${url}/#organization`,
        name,
        url,
        description,
        logo: `${url}/images/suryank-logo.png`,
        telephone: contact.phone,
        email: contact.email,
        taxID: contact.gstin,
        founder: {
          '@type': 'Person',
          name: contact.proprietor,
          jobTitle: 'Founder & Proprietor',
          image: `${url}/images/gautam-choudhary.jpg`,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: contact.address,
          addressLocality: contact.city,
          addressRegion: contact.state,
          postalCode: contact.pincode,
          addressCountry: 'IN',
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      },
      { '@type': 'WebSite', '@id': `${url}/#website`, url, name, publisher: { '@id': `${url}/#organization` } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
