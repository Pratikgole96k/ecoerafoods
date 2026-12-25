import { Link } from 'react-router-dom';
import {
  Factory,
  Store,
  UtensilsCrossed,
  ChefHat,
  Building2,
  Sparkles,
  Soup,
  Boxes,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { INDUSTRIES } from '../data/industries';
import industriesCulinaryImg from '../assets/industries-culinary.jpg';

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

export function IndustriesPage() {
  return (
    <>
      <SEO
        title="Industries We Serve | Ecoera Enterprises - Bulk Food Ingredients"
        description="Ecoera Enterprises serves food processing units, wholesalers, hotels, catering businesses, institutional kitchens, spice manufacturers, ready-to-cook food producers and bulk buyers."
        path="/industries"
      />

      <PageHero
        eyebrow="B2B Applications"
        title="Industries We Serve"
        description="Dehydrated fruit and vegetable ingredients suited for commercial food preparation, seasoning, spice blends, processed foods and ready-to-cook products."
        breadcrumb="Industries We Serve"
        image={industriesCulinaryImg}
        imageAlt="Illustrative B2B culinary showcase of dehydrated food ingredients and spices"
      />

      {/* Intro Split */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-[#DCE7D8] shadow-[0_20px_50px_-24px_rgba(23,61,43,0.22)]">
              <img
                src={industriesCulinaryImg}
                alt="Illustrative showcase of dehydrated onion flakes, garlic, moringa powder, ginger and mixed vegetables"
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
              eyebrow="Why Dehydrated Ingredients"
              title="Practical Value for Commercial Food Operations"
              description="Across domestic food manufacturing and commercial kitchens, dehydrated ingredients streamline prep, simplify inventory storage and reduce perishable produce wastage."
            />
            <ul className="mt-6 space-y-3">
              {[
                'Ready to incorporate into spice blends, seasonings and dry mixes',
                'Compact ambient storage compared to fresh fruits and vegetables',
                'Reduced trimming, peeling and daily kitchen preparation waste',
                'Suited for batch consistency in commercial and institutional cooking',
                'Flexible B2B enquiry discussions tailored to buyer volume needs',
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#252A27]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCE7D8] text-[#173D2B]">
                    <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#173D2B] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#102B1E]"
              >
                <span>Browse Ingredient Catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Industries Cards Grid */}
      <section className="bg-[#F7F5ED] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            align="center"
            eyebrow="Sectors Supported"
            title="Built for Diverse Food Industry Buyers"
            description="Ecoera Enterprises aims to establish dependable relationships across every segment of the domestic food ingredient supply chain."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry, index) => {
              const Icon = industryIconMap[industry.iconName];
              const displayTitle =
                industry.id === 'food-processing'
                  ? 'Food Processing Units'
                  : industry.title;
              return (
                <Reveal key={industry.id} delay={index * 0.04}>
                  <article className="flex h-full flex-col rounded-3xl border border-[#DCE7D8] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/60 hover:shadow-[0_18px_40px_-24px_rgba(23,61,43,0.2)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173D2B] text-[#DEC38A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl leading-snug font-medium text-[#173D2B]">
                      {displayTitle}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5A635D]">
                      {industry.shortDesc}
                    </p>
                    <p className="mt-4 border-t border-[#DCE7D8] pt-4 text-xs leading-relaxed text-[#47784D]">
                      {industry.applications}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Bulk Supply Enquiries"
        headline="Let's Discuss Your Bulk Ingredient Requirements."
        description="Whether you manage a food processing facility, spice brand, wholesale business or commercial kitchen, we welcome your enquiry."
        primaryLabel="Start an Enquiry"
        primaryTo="/contact#enquiry-form"
      />
    </>
  );
}
