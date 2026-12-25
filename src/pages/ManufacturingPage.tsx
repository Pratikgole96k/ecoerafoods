import {
  Sprout,
  SearchCheck,
  Droplets,
  Scissors,
  Flame,
  Cog,
  ShieldCheck,
  PackageCheck,
  CalendarClock,
  Truck,
  Info,
  Wrench,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { PROCESS_STAGES, REPORT_EQUIPMENT } from '../data/process';
import processDehydrationImg from '../assets/process-dehydration.jpg';

const stageIconMap = {
  sprout: Sprout,
  searchCheck: SearchCheck,
  droplets: Droplets,
  scissors: Scissors,
  flame: Flame,
  cog: Cog,
  shieldCheck: ShieldCheck,
  packageCheck: PackageCheck,
  calendarClock: CalendarClock,
  truck: Truck,
} as const;

export function ManufacturingPage() {
  return (
    <>
      <SEO
        title="Manufacturing Process | Ecoera Enterprises - Nashik"
        description="Explore the fruit and vegetable dehydration workflow at Ecoera Enterprises, from raw material sourcing and cleaning to dehydration, packaging and dispatch."
        path="/manufacturing"
      />

      <PageHero
        eyebrow="From Harvest to Ingredient"
        title="Our Manufacturing Process"
        description="A structured, hygienic step-by-step workflow designed to convert fresh fruits and vegetables into practical, shelf-ready dehydrated ingredients."
        breadcrumb="Manufacturing Process"
        image={processDehydrationImg}
        imageAlt="Illustrative view of stainless steel drying trays with sliced vegetables"
      />

      {/* Intro visual split */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              eyebrow="Structured Workflow"
              title="Clean, Controlled Dehydration at Every Stage"
              description="Our intended processing flow emphasises cleanliness, uniform preparation and controlled drying so each ingredient leaves prepared for practical commercial food applications."
            />
            <p className="mt-4 text-sm leading-relaxed text-[#5A635D]">
              Whether handling aromatic vegetables like onion, garlic and ginger or seasonal
              fruits and leafy greens, processing steps are adapted where applicable to
              suit the specific raw material and buyer requirement.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-[#DCE7D8] shadow-[0_20px_50px_-24px_rgba(23,61,43,0.22)]">
              <img
                src={processDehydrationImg}
                alt="Illustrative stainless steel dehydration trays arranged inside a bright clean drying space"
                width={1080}
                height={720}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-center text-xs text-[#5A635D]">
              Illustrative processing image used pending genuine company facility photography.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="bg-[#F7F5ED] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            align="center"
            eyebrow="Step-by-Step"
            title="Ten Stages of Processing"
            description="Every stage is structured to support consistent preparation, responsible handling and reliable packaging."
          />

          <div className="relative mt-14">
            {/* Desktop central vertical line */}
            <div
              className="absolute top-0 bottom-0 left-6 w-px bg-[#DCE7D8] lg:left-1/2 lg:-translate-x-1/2"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {PROCESS_STAGES.map((stage, index) => {
                const Icon = stageIconMap[stage.iconName];
                const isEven = index % 2 === 0;
                return (
                  <Reveal key={stage.step} delay={index * 0.03}>
                    <div className="relative grid items-start gap-6 pl-16 lg:grid-cols-2 lg:gap-12 lg:pl-0">
                      {/* Timeline Node */}
                      <div
                        className="absolute top-5 left-0 flex h-12 w-12 items-center justify-center rounded-2xl border-4 border-[#F7F5ED] bg-[#173D2B] text-[#DEC38A] shadow-md lg:top-6 lg:left-1/2 lg:-translate-x-1/2"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div
                        className={`${
                          isEven
                            ? 'lg:col-start-1 lg:pr-10 lg:text-right'
                            : 'lg:col-start-2 lg:pl-10 lg:text-left'
                        }`}
                      >
                        <article className="rounded-3xl border border-[#DCE7D8] bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#C6A15B]/60 hover:shadow-[0_14px_34px_-20px_rgba(23,61,43,0.18)] sm:p-7">
                          <div
                            className={`flex items-center gap-3 ${
                              isEven ? 'lg:justify-end' : 'justify-start'
                            }`}
                          >
                            <span className="font-serif text-2xl font-medium text-[#C6A15B]">
                              {stage.step}
                            </span>
                            <span className="h-px w-8 bg-[#DCE7D8]" aria-hidden="true" />
                            <span className="text-[0.7rem] font-semibold tracking-[0.16em] text-[#47784D] uppercase">
                              Stage {index + 1}
                            </span>
                          </div>
                          <h3 className="mt-3 font-serif text-xl font-medium text-[#173D2B] sm:text-2xl">
                            {stage.title}
                          </h3>
                          <p className="mt-2 text-sm font-medium text-[#252A27]/85">
                            {stage.summary}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[#5A635D]">
                            {stage.detail}
                          </p>
                        </article>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Identified in Project Report */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Machinery & Equipment"
            title="Proposed Equipment Identified in the Project Report"
            description="The following machinery and equipment are identified in the Ecoera Enterprises project report to support cleaning, cutting, dehydration, milling and protective packaging."
          />

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C6A15B]/35 bg-[#F7F5ED] p-4 text-xs leading-relaxed text-[#5A635D] sm:text-sm">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-[#173D2B]">Disclosure Note:</strong>{' '}
              The items listed below represent proposed machinery and equipment identified
              in the project report and are not presented as independently verified
              installed machinery. Please contact our team for current operational updates.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REPORT_EQUIPMENT.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-[#DCE7D8] bg-[#ECF2EA]/45 p-6 transition-colors hover:border-[#47784D]/50 hover:bg-white">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173D2B] text-[#DEC38A]">
                    <Wrench className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg leading-snug font-medium text-[#173D2B]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A635D]">
                    {item.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Have Questions About Our Processing or Packing?"
        description="Get in touch with Ecoera Enterprises to discuss product formats, order planning and B2B ingredient supply."
        primaryLabel="Contact Our Team"
      />
    </>
  );
}
