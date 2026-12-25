import { useEffect } from 'react';
import { COMPANY } from '../data/company';

const SITE_URL = 'https://ecoerafoods.vercel.app';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

export function SEO({ title, description, path = '/' }: SEOProps) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
    document.title = title;

    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) element.setAttribute('property', prop);
        } else if (selector.includes('name=')) {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:image"]', 'content', `${SITE_URL}/og-image.jpg`);
    setMeta('meta[property="og:site_name"]', 'content', COMPANY.name);
    setMeta('meta[property="og:type"]', 'content', 'website');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', `${SITE_URL}/og-image.jpg`);

    // Accurate LocalBusiness structured data without fabricated ratings, reviews, or certifications
    const scriptId = 'ecoera-structured-data';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: COMPANY.name,
      alternateName: 'Ecoera Foods',
      description,
      slogan: COMPANY.tagline,
      url: canonicalUrl,
      image: `${SITE_URL}/og-image.jpg`,
      logo: `${SITE_URL}/favicon.png`,
      email: COMPANY.email,
      telephone: '+91-9371949382',
      founder: {
        '@type': 'Person',
        name: COMPANY.founder,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'At Post Bhopegaon, Taluka Dindori',
        addressLocality: 'Nashik',
        addressRegion: 'Maharashtra',
        postalCode: '422204',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 20.2130871,
        longitude: 73.9374319,
      },
      hasMap: COMPANY.mapsUrl,
      sameAs: [COMPANY.instagramUrl],
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
    };

    script.textContent = JSON.stringify(structuredData);
  }, [title, description, path]);

  return null;
}
