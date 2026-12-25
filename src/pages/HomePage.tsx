import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sprout,
  ShieldCheck,
  CalendarRange,
  TrendingUp,
  Handshake,
  MessageSquareHeart,
  Factory,
  Store,
  UtensilsCrossed,
  ChefHat,
  Building2,
  Sparkles,
  Soup,
  Boxes,
  Leaf,
  MapPin,
  Check,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { PRODUCTS } from '../data/products';
import { PROCESS_PREVIEW_STAGES } from '../data/process';
import { INDUSTRIES, WHY_CHOOSE_FEATURES } from '../data/industries';
import { COMPANY } from '../data/company';

import heroBannerImg from '../assets/hero-banner.jpg';
import aboutHarvestImg from '../assets/about-harvest.jpg';
import sustainabilityFarmImg from '../assets/sustainability-farm.jpg';

const featureIconMap = {
  sprout: Sprout,
  shieldCheck: ShieldCheck,
  calendarRange: CalendarRange,
  trendingUp: TrendingUp,
  handshake: Handshake,
  messageSquareHeart: MessageSquareHeart,
} as const;

const industryIconMap = {
  factory: Factory,
  store: Store,
  utensilsCrossed: UtensilsCrossed,
  chefHat: ChefHat,
  building2: Building2,
  sparkles: Sparkles,
  soup: Soup,
  boxes: Boxes,
} as const;

export function HomePage() {
  return (
    <>
      <SEO
        title="Ecoera Enterprises | Dehydrated Fruits & Vegetables Manufacturer in Nashik"
        description="Ecoera Enterprises is a fruit and vegetable dehydration and food processing business based in Dindori, Nashik, Maharashtra. Explore dehydrated onion, garlic, moringa, ginger, tomato powder, mixed vegetables and seasonal fruit ingredients."
        path="/"
      />

      {/* Full-Width Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#102B1E] pt-28 pb-20 lg:min-h-[94vh]">
        <img
          src={heroBannerImg}
          alt="Illustrative arrangement of fresh vegetables and dehydrated food ingredients on deep forest green slate"
          width={1344}
          height={756}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F271B]/95 via-[#173D2B]/80 to-[#102B1E]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#102B1E]/75 via-transparent to-[#102B1E]/40"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#C6A15B]/45 bg-[#173D2B]/85 px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#DEC38A] uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
              <span>Dindori, Nashik &middot; Maharashtra</span>
            </div>

            <h1 className="font-serif text-4xl leading-[1.09] font-medium tracking-[-0.02em] text-white text-balance sm:text-5xl lg:text-[3.75rem]">
              Preserving Nature&rsquo;s Goodness, One Ingredient at a Time.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#DCE7D8]/95 sm:text-lg">
              Ecoera Enterprises is a food processing and manufacturing business focused
              on the dehydration of fruits and vegetables. We aim to transform fresh
              agricultural produce into convenient, value-added ingredients for food
              businesses and bulk buyers.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-7 py-3.5 text-sm font-semibold text-[#173D2B] shadow-lg transition-all hover:bg-[#DEC38A]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7D8]/50 bg-[#173D2B]/40 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/15"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-1 gap-4 border-t border-[#DCE7D8]/20 pt-7 sm:grid-cols-3">
              <div>
                <p className="font-serif text-lg text-[#DEC38A]">B2B Focus</p>
                <p className="mt-0.5 text-xs text-[#DCE7D8]/80">
                  Bulk food ingredient supply
                </p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#DEC38A]">Nashik Belt</p>
                <p className="mt-0.5 text-xs text-[#DCE7D8]/80">
                  Regional agricultural sourcing
                </p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#DEC38A]">Value Addition</p>
                <p className="mt-0.5 text-xs text-[#DCE7D8]/80">
                  Dehydrated fruits &amp; vegetables
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section A: About Ecoera */}
      <section className="relative bg-[#F7F5ED] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl bg-[#DCE7D8] shadow-[0_24px_60px_-24px_rgba(23,61,43,0.28)]">
                <img
                  src={aboutHarvestImg}
                  alt="Illustrative harvest of fresh onions, garlic, ginger and green moringa leaves"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-[#DCE7D8] bg-white px-5 py-3.5 shadow-sm sm:absolute sm:-right-6 sm:-bottom-6 sm:mt-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECF2EA] text-[#173D2B]">
                  <Leaf className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-serif text-sm font-semibold text-[#173D2B]">
                    {COMPANY.tagline}
                  </p>
                  <p className="text-xs text-[#5A635D]">{COMPANY.cityRegion}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <SectionHeader
              eyebrow="About Ecoera"
              title="Connecting Fresh Agricultural Produce with Reliable Food Ingredients"
              description="Based in Bhopegaon, Taluka Dindori, District Nashik, Maharashtra, Ecoera Enterprises is a fruit and vegetable dehydration manufacturing business built to serve domestic food processors, traders and institutional buyers."
            />

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                'Agricultural value addition',
                'Dehydrated food ingredients',
                'Local raw material sourcing',
                'B2B supply focus',
                'Sustainable processing approach',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#252A27]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCE7D8] text-[#173D2B]">
                    <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#173D2B] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#102B1E]"
              >
                <span>Discover Our Company</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section B: Our Product Range */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Our Product Range"
              title="Dehydrated Fruit & Vegetable Ingredients"
              description="Thoughtfully processed dry ingredients crafted to support convenience, storage practicality and commercial food applications."
            />
            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-1.5 border-b border-[#C6A15B] pb-1 text-sm font-semibold text-[#173D2B] transition-colors hover:text-[#47784D]"
            >
              <span>View Full Catalogue</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, index) => (
              <Reveal key={product.id} delay={index * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#DCE7D8]/80 bg-[#F7F5ED]/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/60 hover:bg-white hover:shadow-[0_20px_50px_-24px_rgba(23,61,43,0.22)]">
                  <div className="relative overflow-hidden bg-[#EFECE0]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={720}
                      height={540}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#173D2B]/92 px-3 py-1 text-[0.68rem] font-medium tracking-[0.08em] text-[#DEC38A] uppercase">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-xl leading-snug font-medium text-[#173D2B]">
                      {product.name}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5A635D]">
                      {product.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-[#DCE7D8] pt-4">
                      <Link
                        to={`/products#${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D2B] transition-colors group-hover:text-[#47784D]"
                      >
                        <span>View Details</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-[#5A635D]">
            Product photographs shown are illustrative stock-style visuals pending company facility photography.
          </p>
        </div>
      </section>

      {/* Section C: Why Choose Ecoera Enterprises */}
      <section className="bg-[#ECF2EA]/65 bg-grain py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            align="center"
            eyebrow="Why Choose Us"
            title="Why Choose Ecoera Enterprises?"
            description="Practical manufacturing discipline, regional sourcing awareness and responsive service built for long-term B2B relationships."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((feature, index) => {
              const Icon = featureIconMap[feature.iconName];
              return (
                <Reveal key={feature.title} delay={index * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#DCE7D8] bg-white p-7 transition-all duration-300 hover:border-[#C6A15B]/60 hover:shadow-[0_14px_40px_-20px_rgba(23,61,43,0.18)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173D2B] text-[#DEC38A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-[#173D2B]">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A635D]">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section D: Manufacturing Process Preview */}
      <section className="relative overflow-hidden bg-[#173D2B] py-20 text-white sm:py-24 lg:py-28">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(198,161,91,0.12),transparent_48%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              theme="dark"
              eyebrow="How We Process"
              title="Manufacturing Process Overview"
              description="A structured farm-to-dispatch workflow designed around careful sorting, hygienic preparation, controlled dehydration and protective packing."
            />
            <Link
              to="/manufacturing"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#173D2B] transition-colors hover:bg-[#DEC38A]"
            >
              <span>Explore Full Process</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {PROCESS_PREVIEW_STAGES.map((stage, index) => (
              <Reveal key={stage.step} delay={index * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-[#DCE7D8]/15 bg-white/[0.04] p-5 transition-colors hover:border-[#C6A15B]/55 hover:bg-white/[0.08]">
                  <span className="font-serif text-2xl font-medium text-[#DEC38A]">
                    {stage.step}
                  </span>
                  <h3 className="mt-3 font-sans text-sm font-semibold leading-snug text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#DCE7D8]/75">
                    {stage.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section E: Industries We Serve */}
      <section className="bg-[#F7F5ED] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            align="center"
            eyebrow="Industries We Serve"
            title="Supporting Food Businesses & Bulk Buyers"
            description="Dehydrated fruit and vegetable ingredients designed to fit seamlessly into commercial kitchens, spice blending and food production."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry, index) => {
              const Icon = industryIconMap[industry.iconName];
              return (
                <Reveal key={industry.id} delay={index * 0.04}>
                  <Link
                    to="/industries"
                    className="group flex h-full flex-col rounded-2xl border border-[#DCE7D8] bg-white p-6 transition-all duration-300 hover:border-[#47784D]/50 hover:shadow-[0_14px_36px_-22px_rgba(23,61,43,0.22)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECF2EA] text-[#173D2B] transition-colors group-hover:bg-[#173D2B] group-hover:text-[#DEC38A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg leading-snug font-medium text-[#173D2B]">
                      {industry.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5A635D]">
                      {industry.shortDesc}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section F: Sustainability Editorial Section */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <SectionHeader
              eyebrow="Sustainability"
              title="Better Food Utilisation. A More Sustainable Future."
              description="Dehydration helps extend the usable shelf life of fresh agricultural produce, supporting reduced post-harvest wastage and more thoughtful utilisation of locally grown fruits and vegetables across seasons."
            />
            <p className="mt-4 text-sm leading-relaxed text-[#5A635D]">
              By turning perishable harvests into compact, dry ingredients, food processing
              enterprises help make regional produce easier to store, transport and use
              responsibly across commercial food supply chains.
            </p>
            <div className="mt-8">
              <Link
                to="/quality-sustainability"
                className="inline-flex items-center gap-2 border-b border-[#173D2B] pb-1 text-sm font-semibold text-[#173D2B] transition-colors hover:border-[#C6A15B] hover:text-[#47784D]"
              >
                <span>Read Our Quality &amp; Sustainability Approach</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl bg-[#DCE7D8] shadow-[0_24px_60px_-28px_rgba(23,61,43,0.28)]">
              <img
                src={sustainabilityFarmImg}
                alt="Illustrative landscape of lush green agricultural farmland inspired by Dindori, Nashik"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Google Reviews CTA */}
      <GoogleReviewsSection />

      {/* Section G: CTA */}
      <CTASection
        headline="Looking for Reliable Dehydrated Food Ingredients?"
        description="Connect with Ecoera Enterprises to discuss your product requirements and bulk supply enquiries."
        primaryLabel="Contact Us"
        primaryTo="/contact#enquiry-form"
      />
    </>
  );
}
