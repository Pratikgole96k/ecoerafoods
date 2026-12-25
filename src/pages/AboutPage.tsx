import { Link } from 'react-router-dom';
import {
  MapPin,
  Target,
  Eye,
  Compass,
  Building2,
  User,
  ArrowRight,
  Sprout,
  Handshake,
  ShieldCheck,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { COMPANY } from '../data/company';
import aboutHarvestImg from '../assets/about-harvest.jpg';
import sustainabilityFarmImg from '../assets/sustainability-farm.jpg';

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us | Ecoera Enterprises - Nashik"
        description="Learn about Ecoera Enterprises, a fruit and vegetable dehydration manufacturing proprietorship based in Bhopegaon, Dindori, Nashik, Maharashtra, promoted by Mr. Rushikesh Kawale."
        path="/about"
      />

      <PageHero
        eyebrow="Who We Are"
        title="About Ecoera Enterprises"
        description="A fruit and vegetable dehydration manufacturing enterprise grounded in regional sourcing, thoughtful processing and dependable B2B relationships."
        breadcrumb="About Us"
        image={sustainabilityFarmImg}
        imageAlt="Lush agricultural farmland inspired by Nashik, Maharashtra"
      />

      {/* Company Introduction */}
      <section className="bg-[#F7F5ED] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-[#DCE7D8] shadow-[0_20px_50px_-24px_rgba(23,61,43,0.25)]">
              <img
                src={aboutHarvestImg}
                alt="Illustrative harvest of onions, garlic, ginger and moringa leaves in woven baskets"
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <SectionHeader
              eyebrow="Company Overview"
              title="Dedicated to Agricultural Value Addition"
            />
            <div className="mt-5 space-y-4 text-[0.98rem] leading-relaxed text-[#252A27]/85">
              <p>
                Ecoera Enterprises is a food processing and manufacturing enterprise
                located in Bhopegaon, Taluka Dindori, District Nashik, Maharashtra. The
                business focuses on the dehydration of fruits and vegetables to create
                value-added food ingredients for domestic food businesses and bulk buyers.
              </p>
              <p>
                Promoted by {COMPANY.founder}, the enterprise aims to support agricultural
                value addition through responsible sourcing, quality-focused processing
                and customer-oriented business practices.
              </p>
              <p>
                With a focus on dehydrated food ingredients, Ecoera Enterprises aims to
                build reliable business relationships with wholesalers, food processors,
                hotels, institutional buyers and other food industry customers.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Story & Our Business */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-[#DCE7D8] bg-[#F7F5ED]/60 p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173D2B] text-[#DEC38A]">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-serif text-2xl font-medium text-[#173D2B] sm:text-3xl">
                Our Story
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5A635D] sm:text-[0.95rem]">
                Situated in Dindori, Nashik—a region closely connected with fresh fruit
                and vegetable cultivation—Ecoera Enterprises was conceived to bridge fresh
                regional produce with the practical ingredient needs of modern food
                businesses. Through dehydration, perishable harvests are converted into
                easier-to-store, versatile dry food ingredients that support both reduced
                wastage and commercial convenience.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-3xl border border-[#DCE7D8] bg-[#F7F5ED]/60 p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173D2B] text-[#DEC38A]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-serif text-2xl font-medium text-[#173D2B] sm:text-3xl">
                Our Business
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex flex-col justify-between gap-1 border-b border-[#DCE7D8] pb-3 sm:flex-row">
                  <dt className="font-medium text-[#5A635D]">Business Name</dt>
                  <dd className="font-semibold text-[#173D2B]">{COMPANY.name}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 border-b border-[#DCE7D8] pb-3 sm:flex-row">
                  <dt className="font-medium text-[#5A635D]">Constitution</dt>
                  <dd className="font-semibold text-[#173D2B]">{COMPANY.constitution}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 border-b border-[#DCE7D8] pb-3 sm:flex-row">
                  <dt className="font-medium text-[#5A635D]">Sector</dt>
                  <dd className="font-semibold text-[#173D2B]">{COMPANY.businessType}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 border-b border-[#DCE7D8] pb-3 sm:flex-row">
                  <dt className="font-medium text-[#5A635D]">Core Activity</dt>
                  <dd className="font-semibold text-[#173D2B]">{COMPANY.activity}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 sm:flex-row">
                  <dt className="font-medium text-[#5A635D]">Location</dt>
                  <dd className="font-semibold text-[#173D2B] sm:text-right">
                    Bhopegaon, Dindori, Nashik
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#ECF2EA]/75 bg-grain py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            align="center"
            eyebrow="Purpose & Direction"
            title="Our Vision & Mission"
          />

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-3xl bg-[#173D2B] p-8 text-white shadow-lg sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C6A15B]/40 bg-white/10 text-[#DEC38A]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-medium text-[#DEC38A] sm:text-3xl">
                  Our Vision
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#DCE7D8]/95">
                  &ldquo;To become a trusted name in dehydrated fruit and vegetable
                  ingredients through quality-focused manufacturing and responsible
                  business practices.&rdquo;
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col rounded-3xl border border-[#DCE7D8] bg-white p-8 shadow-sm sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECF2EA] text-[#173D2B]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-medium text-[#173D2B] sm:text-3xl">
                  Our Mission
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#5A635D]">
                  &ldquo;To add value to agricultural produce by offering useful
                  dehydrated food ingredients, supporting local sourcing and building
                  dependable relationships with customers.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Our Approach"
            title="Guided by Practicality, Care and Accountability"
            description="Every stage of our business focuses on straightforward practices that serve both agricultural supply partners and commercial food buyers."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Responsible Sourcing',
                text: 'Working with regional produce availability in and around Dindori, Nashik to support local agricultural value chains.',
              },
              {
                icon: ShieldCheck,
                title: 'Quality-Focused Processing',
                text: 'Maintaining attention to inspection, hygienic handling, controlled dehydration and suitable packing for dry ingredients.',
              },
              {
                icon: Handshake,
                title: 'Customer-Oriented Service',
                text: 'Listening closely to buyer needs, communicating honestly about availability and building steady domestic partnerships.',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="rounded-2xl border border-[#DCE7D8] bg-[#F7F5ED]/60 p-7">
                  <item.icon className="h-6 w-6 text-[#47784D]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#173D2B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A635D]">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="bg-[#F7F5ED] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-[#DCE7D8] bg-white p-8 shadow-[0_20px_50px_-28px_rgba(23,61,43,0.2)] sm:p-12">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#173D2B] text-[#DEC38A]">
                  <User className="h-9 w-9" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#47784D] uppercase">
                    Leadership
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl font-medium text-[#173D2B] sm:text-3xl">
                    {COMPANY.founder}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#C6A15B]">
                    {COMPANY.founderTitle}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-[#5A635D]">
                    <MapPin className="h-3.5 w-3.5 text-[#47784D]" aria-hidden="true" />
                    <span>{COMPANY.fullAddress}</span>
                  </p>
                </div>
              </div>
              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#DCE7D8] pt-6">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#173D2B] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#102B1E]"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE7D8] bg-[#F7F5ED] px-6 py-2.5 text-xs font-semibold text-[#173D2B] transition-colors hover:border-[#47784D]"
                >
                  <span>Connect With Us</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        headline="Interested in Working With Ecoera Enterprises?"
        description="Reach out to discuss our dehydrated ingredient range, seasonal availability or bulk buyer requirements."
      />
    </>
  );
}
