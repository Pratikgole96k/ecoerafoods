import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  image,
  imageAlt = '',
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#173D2B] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt}
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#102B1E]/95 via-[#173D2B]/90 to-[#173D2B]/75"
            aria-hidden="true"
          />
        </>
      )}
      {!image && (
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,161,91,0.14),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(71,120,77,0.28),transparent_50%)]"
          aria-hidden="true"
        />
      )}

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#DCE7D8]/80">
          <Link to="/" className="transition-colors hover:text-[#DEC38A]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
          <span className="font-medium text-[#DEC38A]">{breadcrumb}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-[#DEC38A] uppercase">
            <span className="h-px w-8 bg-[#C6A15B]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="font-serif text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-white text-balance sm:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#DCE7D8]/90 sm:text-lg">
            {description}
          </p>
        </motion.div>
      </div>

      {/* Subtle bottom gold hairline */}
      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/50 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
