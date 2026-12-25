import {
  SearchCheck,
  Sparkles,
  Gauge,
  Droplet,
  PackageCheck,
  Users,
  Sprout,
  Handshake,
  Recycle,
  Zap,
  Leaf,
  Sun,
  Info,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import sustainabilityFarmImg from '../assets/sustainability-farm.jpg';
import aboutHarvestImg from '../assets/about-harvest.jpg';

const QUALITY_PILLARS = [
  {
    icon: SearchCheck,
    title: 'Raw Material Inspection',
    description:
      'Incoming fruits and vegetables are visually reviewed and sorted to remove unsuitable produce prior to preparation.',
  },
  {
    icon: Sparkles,
    title: 'Hygienic Handling',
    description:
      'Emphasis on clean preparation surfaces, thorough washing and disciplined handling habits across processing stages.',
  },
  {
    icon: Gauge,
    title: 'Consistent Processing',
    description:
      'Structured cutting, drying and optional milling routines designed to support reliable ingredient uniformity.',
  },
  {
    icon: Droplet,
    title: 'Moisture Consistency',
    description:
      'Careful attention during dehydration aimed at achieving suitable dryness for convenient storage and commercial use.',
  },
  {
    icon: PackageCheck,
    title: 'Suitable Packaging',
    description:
      'Using vacuum or suitable food-grade packing options to help protect dehydrated produce from ambient humidity.',
  },
  {
    icon: Users,
    title: 'Customer Requirements',
    description:
      'Aligning product formats, packing enquiries and dispatch communication directly with buyer expectations.',
  },
] as const;

const SUSTAINABILITY_PILLARS = [
  {
    icon: Sprout,
    title: 'Responsible Local Sourcing',
    description:
      'Prioritising proximity to agricultural cultivation around Dindori and Nashik to support fresher inputs and shorter sourcing distances.',
  },
  {
    icon: Handshake,
    title: 'Supporting Local Agricultural Communities',
    description:
      'Adding value to regionally grown fruits and vegetables creates additional market channels beyond fresh-produce sales.',
  },
  {
    icon: Recycle,
    title: 'Reducing Post-Harvest Wastage',
    description:
      'Converting perishable crops into dehydrated ingredients helps extend usability and curb seasonal spoilage.',
  },
  {
    icon: Zap,
    title: 'Efficient Use of Water & Energy',
    description:
      'Mindful planning of washing, drying and batch loads to encourage responsible resource usage throughout operations.',
  },
  {
    icon: Leaf,
    title: 'Responsible Waste Disposal',
    description:
      'Conscientious handling of organic peels, trimmings and processing by-products in an orderly, responsible manner.',
  },
  {
    icon: Sun,
    title: 'Better Utilisation of Seasonal Produce',
    description:
      'Preserving seasonal harvests enables food businesses to draw upon practical dry ingredients beyond peak harvest windows.',
  },
] as const;

export function QualitySustainabilityPage() {
  return (
    <>
      <SEO
        title="Quality & Sustainability | Ecoera Enterprises - Nashik"
        description="Learn how Ecoera Enterprises approaches quality-focused dehydration, hygienic handling, responsible local sourcing and reducing post-harvest wastage in Nashik."
        path="/quality-sustainability"
      />

      <PageHero
        eyebrow="Responsible Manufacturing"
        title="Quality & Sustainability"
        description="A practical commitment to careful ingredient handling, hygienic processing and more sustainable utilisation of regional agricultural produce."
        breadcrumb="Quality & Sustainability"
        image={sustainabilityFarmImg}
        imageAlt="Green agricultural fields inspired by Nashik, Maharashtra"
      />

      {/* Quality-Focused Approach */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="Quality Focus"
                title="Attention to Detail at Every Processing Stage"
                description="Our quality-focused approach centres on straightforward food-handling discipline rather than exaggerated claims—ensuring raw materials are thoughtfully inspected, cleaned, dehydrated and packed."
              />
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#DCE7D8] bg-[#ECF2EA]/70 p-4 text-xs leading-relaxed text-[#5A635D]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#47784D]" aria-hidden="true" />
                <p>
                  Ecoera Enterprises does not list third-party certifications unless
                  verified certificates are directly supplied. Buyers may contact us to
                  request current documentation and compliance details.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl bg-[#DCE7D8] shadow-[0_20px_50px_-24px_rgba(23,61,43,0.22)]">
                <img
                  src={aboutHarvestImg}
                  alt="Illustrative photograph of sorted fresh vegetables including onions, garlic, ginger and moringa"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {QUALITY_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#DCE7D8] bg-[#F7F5ED]/60 p-7 transition-all hover:border-[#C6A15B]/60 hover:bg-white hover:shadow-[0_14px_34px_-22px_rgba(23,61,43,0.2)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173D2B] text-[#DEC38A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-[#173D2B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A635D]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Banner */}
      <section className="relative overflow-hidden bg-[#173D2B] py-20 text-white sm:py-24">
        <img
          src={sustainabilityFarmImg}
          alt="Illustrative agricultural landscape of Nashik region"
          width={1200}
          height={675}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#102B1E]/95 via-[#173D2B]/90 to-[#102B1E]/80"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#DEC38A] uppercase">
              Agricultural Stewardship
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.2] font-medium text-white text-balance sm:text-4xl lg:text-[2.75rem]">
              Better Food Utilisation. A More Sustainable Future.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#DCE7D8]/90">
              Dehydration extends the practical lifespan of fresh harvests, reducing the
              pressure of rapid spoilage and enabling food businesses to make more
              complete use of locally grown fruits and vegetables.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Sustainability Grid */}
      <section className="bg-[#F7F5ED] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            align="center"
            eyebrow="Sustainability"
            title="Six Pillars of Responsible Practice"
            description="Practical steps aimed at aligning agricultural value addition with resource awareness and regional stewardship."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SUSTAINABILITY_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="flex h-full flex-col rounded-3xl border border-[#DCE7D8] bg-white p-7 shadow-xs transition-all hover:border-[#47784D]/50 hover:shadow-[0_14px_34px_-22px_rgba(23,61,43,0.18)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECF2EA] text-[#173D2B]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-[#173D2B]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A635D]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        headline="Partner With a Quality-Focused Food Processing Team"
        description="Connect with Ecoera Enterprises to learn more about our ingredients, handling approach and supply discussions."
      />
    </>
  );
}
