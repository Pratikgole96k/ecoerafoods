import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  Building2,
  User,
  Instagram,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { EnquiryForm } from '../components/EnquiryForm';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { COMPANY } from '../data/company';
import sustainabilityFarmImg from '../assets/sustainability-farm.jpg';

export function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us | Ecoera Enterprises - Dindori, Nashik"
        description="Contact Ecoera Enterprises in Bopegaon, Dindori, Nashik, Maharashtra for dehydrated fruit and vegetable ingredient enquiries. Call +91 9371949382 or email ecoeraenterprises29@gmail.com."
        path="/contact"
      />

      <PageHero
        eyebrow="Get in Touch"
        title="Contact Ecoera Enterprises"
        description="Connect with our team for dehydrated fruit and vegetable ingredient enquiries, bulk supply discussions or partnership opportunities."
        breadcrumb="Contact Us"
        image={sustainabilityFarmImg}
        imageAlt="Agricultural region surrounding Dindori, Nashik"
      />

      <section className="bg-[#F7F5ED] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Contact Details Sidebar */}
          <Reveal className="lg:col-span-5">
            <SectionHeader
              eyebrow="Contact Information"
              title="Direct Business Channels"
              description="Reach out via phone, email or WhatsApp, or follow the Google Maps link for directions to our location in Dindori, Nashik."
            />

            {/* Quick Action Buttons */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#173D2B] px-4 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#102B1E]"
              >
                <Phone className="h-4 w-4 text-[#DEC38A]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={COMPANY.emailHref}
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#173D2B]/20 bg-white px-4 py-3.5 text-sm font-medium text-[#173D2B] transition-colors hover:border-[#47784D] hover:bg-[#ECF2EA]"
              >
                <Mail className="h-4 w-4 text-[#47784D]" aria-hidden="true" />
                <span>Email Us</span>
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#47784D]/30 bg-[#ECF2EA] px-4 py-3.5 text-sm font-medium text-[#173D2B] transition-colors hover:bg-[#DCE7D8]"
              >
                <MessageCircle className="h-4 w-4 text-[#47784D]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#C6A15B] px-4 py-3.5 text-sm font-semibold text-[#173D2B] transition-colors hover:bg-[#DEC38A]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Structured Contact Card */}
            <div className="mt-8 space-y-5 rounded-3xl border border-[#DCE7D8] bg-white p-7 shadow-xs">
              <div className="flex items-start gap-3.5 border-b border-[#DCE7D8] pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF2EA] text-[#173D2B]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#47784D] uppercase">
                    Business Name
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium text-[#173D2B]">
                    {COMPANY.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5A635D]">{COMPANY.tagline}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-b border-[#DCE7D8] pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF2EA] text-[#173D2B]">
                  <User className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#47784D] uppercase">
                    Founder / Promoter
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#173D2B]">
                    {COMPANY.founder}
                  </p>
                  <p className="text-xs text-[#5A635D]">{COMPANY.constitution}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-b border-[#DCE7D8] pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF2EA] text-[#173D2B]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#47784D] uppercase">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#252A27]">
                    {COMPANY.addressLine1}
                    <br />
                    {COMPANY.addressLine2}
                  </p>
                  <a
                    href={COMPANY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#47784D] hover:text-[#173D2B] hover:underline"
                  >
                    <span>Open Location in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-b border-[#DCE7D8] pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF2EA] text-[#173D2B]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#47784D] uppercase">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-1 block text-sm font-semibold text-[#173D2B] hover:text-[#47784D]"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-b border-[#DCE7D8] pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF2EA] text-[#173D2B]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#47784D] uppercase">
                    Official Email
                  </p>
                  <a
                    href={COMPANY.emailHref}
                    className="mt-1 block break-all text-sm font-semibold text-[#173D2B] hover:text-[#47784D]"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF2EA] text-[#173D2B]">
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#47784D] uppercase">
                    Instagram
                  </p>
                  <a
                    href={COMPANY.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D2B] hover:text-[#47784D]"
                  >
                    <span>{COMPANY.instagramHandle}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div
              id="enquiry-form"
              className="scroll-mt-28 rounded-3xl border border-[#DCE7D8] bg-white p-7 shadow-[0_20px_50px_-28px_rgba(23,61,43,0.18)] sm:p-10"
            >
              <div className="mb-7">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#47784D] uppercase">
                  Send a Message
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#173D2B] sm:text-3xl">
                  Business &amp; Bulk Enquiry Form
                </h2>
                <p className="mt-2 text-sm text-[#5A635D]">
                  Share your details and ingredient requirements below to prepare your
                  enquiry directly for our team.
                </p>
              </div>

              <EnquiryForm mode="contact" />
            </div>

            {/* Map Location Card with Interactive Embed */}
            <div className="mt-8 overflow-hidden rounded-3xl border border-[#DCE7D8] bg-[#173D2B] text-white shadow-sm">
              <div className="relative h-[300px] w-full bg-[#DCE7D8] sm:h-[340px]">
                <iframe
                  title="Ecoera Enterprises Location — Bopegaon, Dindori, Nashik"
                  src={COMPANY.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#DEC38A] uppercase">
                    Visit / Location
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-medium text-white sm:text-2xl">
                    Bopegaon, Tal. Dindori, Dist. Nashik
                  </h3>
                  <p className="mt-1 text-sm text-[#DCE7D8]/85">
                    Maharashtra &ndash; 422205, India
                  </p>
                </div>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#173D2B] transition-colors hover:bg-[#DEC38A]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Open Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <GoogleReviewsSection />
    </>
  );
}
