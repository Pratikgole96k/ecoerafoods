import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ExternalLink, MessageCircle, Instagram } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY, NAV_LINKS } from '../data/company';
import { PRODUCTS } from '../data/products';

export function Footer() {
  return (
    <footer className="relative bg-[#173D2B] text-[#DCE7D8]">
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="ECOERA ENTERPRISES Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 font-serif text-lg italic text-[#DEC38A]">
              {COMPANY.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#DCE7D8]/80">
              A fruit and vegetable dehydration and food processing enterprise based in
              Bhopegaon, Dindori, Nashik, Maharashtra, offering value-added dehydrated
              ingredients for food businesses and bulk buyers.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/45 bg-[#FFFFFF]/5 px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#173D2B]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7D8]/25 bg-transparent px-4 py-2 text-xs font-medium text-[#DCE7D8] transition-colors hover:border-[#DEC38A] hover:text-[#DEC38A]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Google Maps</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ecoera Enterprises on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7D8]/25 bg-transparent px-4 py-2 text-xs font-medium text-[#DCE7D8] transition-colors hover:border-[#C6A15B] hover:text-[#DEC38A]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Instagram</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-[#DEC38A] uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#DCE7D8]/85 transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-[#DEC38A] uppercase">
              Our Products
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products#${product.slug}`}
                    className="text-[#DCE7D8]/85 transition-colors hover:text-[#FFFFFF]"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-[#DEC38A] uppercase">
              Contact Details
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#DCE7D8]/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <div>
                  <p className="text-white">{COMPANY.name}</p>
                  <p className="mt-0.5 leading-relaxed">{COMPANY.fullAddress}</p>
                  <a
                    href={COMPANY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#DEC38A] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <a
                  href={COMPANY.phoneHref}
                  className="font-medium text-white transition-colors hover:text-[#DEC38A]"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <a
                  href={COMPANY.emailHref}
                  className="break-all transition-colors hover:text-[#DEC38A]"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#DCE7D8]/15 pt-7 text-xs text-[#DCE7D8]/70 sm:flex-row sm:items-center">
          <p>{COMPANY.copyright}</p>
          <p>
            Food Processing &amp; Manufacturing &middot; Dindori, Nashik, Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  );
}
