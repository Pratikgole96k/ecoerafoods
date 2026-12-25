import { ExternalLink, MapPin, MessageSquareQuote, Star } from 'lucide-react';
import { COMPANY } from '../data/company';
import { Reveal } from './Reveal';

export function GoogleReviewsSection() {
  return (
    <section className="bg-[#ECF2EA]/65 bg-grain py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#DCE7D8] bg-white p-8 shadow-[0_18px_46px_-26px_rgba(23,61,43,0.2)] sm:p-10 lg:p-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#47784D] uppercase">
                  <span className="h-px w-7 bg-[#C6A15B]" aria-hidden="true" />
                  <span>Google Business Profile</span>
                </div>
                <h2 className="font-serif text-2xl leading-snug font-medium text-[#173D2B] sm:text-3xl">
                  See Genuine Reviews &amp; Share Your Experience on Google
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5A635D] sm:text-[0.95rem]">
                  Have you purchased dehydrated ingredients or connected with{' '}
                  <strong className="font-semibold text-[#173D2B]">{COMPANY.shortName}</strong>?
                  Read customer feedback directly on our Google Maps listing or
                  leave an honest review to help other food businesses discover us.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#5A635D]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#173D2B]">
                    <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                    <span>Ecoera enterprises &middot; Dindori, Nashik</span>
                  </span>
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#173D2B] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#102B1E]"
                >
                  <Star className="h-4 w-4 text-[#DEC38A]" aria-hidden="true" />
                  <span>View Google Reviews</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C6A15B] bg-[#F7F5ED] px-6 py-3.5 text-sm font-semibold text-[#173D2B] transition-colors hover:bg-[#DCE7D8]/50"
                >
                  <MessageSquareQuote className="h-4 w-4 text-[#47784D]" aria-hidden="true" />
                  <span>Write a Review</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
