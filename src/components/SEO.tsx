import { useEffect } from 'react';
import { COMPANY } from '../data/company';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

export function SEO({ title, description, path = '/' }: SEOProps) {
  useEffect(() => {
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

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:site_name"]', 'content', COMPANY.name);
    setMeta('meta[property="og:type"]', 'content', 'website');

    // Accurate structured data without fabricated ratings, reviews, or certifications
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
      '@type': 'Organization',
      name: COMPANY.name,
      description,
      slogan: COMPANY.tagline,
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
      hasMap: COMPANY.mapsUrl,
      sameAs: [COMPANY.instagramUrl],
      url: `https://ecoerafoods.vercel.app${path}`,
    };

    script.textContent = JSON.stringify(structuredData);
  }, [title, description, path]);

  return null;
}
