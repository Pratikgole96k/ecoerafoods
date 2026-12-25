import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/company';
import { Reveal } from './Reveal';

interface CTASectionProps {
  eyebrow?: string;
  headline: string;
  description: string;
  primaryLabel?: string;
  primaryTo?: string;
  showWhatsApp?: boolean;
}

export function CTASection({
  eyebrow = 'B2B Partnerships',
  headline,
  description,
  primaryLabel = 'Contact Us',
  primaryTo = '/contact#enquiry-form',
  showWhatsApp = true,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#173D2B] py-20 sm:py-24">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(198,161,91,0.16),transparent_48%),radial-gradient(circle_at_15%_85%,rgba(71,120,77,0.32),transparent_52%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-[#DEC38A] uppercase">
            <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
            <span>{eyebrow}</span>
            <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl leading-[1.15] font-medium text-white text-balance sm:text-4xl lg:text-[2.75rem]">
            {headline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#DCE7D8]/90 sm:text-lg">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={primaryTo}
              className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-7 py-3.5 text-sm font-semibold text-[#173D2B] shadow-md transition-all hover:bg-[#DEC38A]"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {showWhatsApp && (
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7D8]/40 bg-white/5 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#DEC38A] hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#DEC38A]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
