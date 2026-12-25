import { useState } from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { EnquiryForm } from '../components/EnquiryForm';
import { PRODUCTS, type ProductItem } from '../data/products';
import industriesCulinaryImg from '../assets/industries-culinary.jpg';

const CATEGORIES = [
  'All',
  'Dehydrated Vegetables',
  'Leaf Powders',
  'Nut Powders',
  'Dehydrated Blends',
  'Seasonal Fruits',
] as const;

export function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [enquiryProduct, setEnquiryProduct] = useState<string>(PRODUCTS[0].name);

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  const handleEnquireClick = (product: ProductItem) => {
    setEnquiryProduct(product.name);
    const formEl = document.getElementById('product-enquiry');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SEO
        title="Our Products | Ecoera Enterprises - Dehydrated Food Ingredients"
        description="Explore Ecoera Enterprises' range of dehydrated onion flakes and powder, garlic flakes, moringa powder, dehydrated ginger, tomato powder, kaju (cashew) powder, badam (almond) powder, mixed vegetables and seasonal fruits."
        path="/products"
      />

      <PageHero
        eyebrow="Product Catalogue"
        title="Our Dehydrated Ingredient Range"
        description="Value-added fruit and vegetable ingredients processed in Dindori, Nashik for food processing companies, wholesalers, spice blenders and commercial kitchens."
        breadcrumb="Our Products"
        image={industriesCulinaryImg}
        imageAlt="Illustrative culinary bowls of dehydrated vegetable ingredients and botanical powders"
      />

      {/* Category Filter */}
      <section className="border-b border-[#DCE7D8] bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter products by category">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#173D2B] text-white shadow-sm'
                      : 'border border-[#DCE7D8] bg-[#F7F5ED] text-[#252A27] hover:border-[#47784D] hover:bg-[#ECF2EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#5A635D]">
            Showing <span className="font-semibold text-[#173D2B]">{filteredProducts.length}</span>{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </section>

      {/* Product Detail Cards */}
      <section className="bg-[#F7F5ED] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8 lg:px-10">
          {filteredProducts.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.04}>
              <article
                id={product.slug}
                className="scroll-mt-28 overflow-hidden rounded-3xl border border-[#DCE7D8] bg-white shadow-[0_16px_44px_-24px_rgba(23,61,43,0.16)]"
              >
                <div
                  className={`grid items-stretch lg:grid-cols-12 ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`relative bg-[#EFECE0] lg:col-span-5 ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={720}
                      height={540}
                      loading="lazy"
                      decoding="async"
                      className="h-full min-h-[260px] w-full object-cover"
                    />
                    <span className="absolute top-5 left-5 rounded-full bg-[#173D2B]/92 px-3.5 py-1 text-[0.7rem] font-medium tracking-[0.1em] text-[#DEC38A] uppercase">
                      {product.category}
                    </span>
                  </div>

                  <div
                    className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${
                      index % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <h2 className="font-serif text-2xl leading-tight font-medium text-[#173D2B] sm:text-3xl">
                        {product.name}
                      </h2>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-[#252A27]/85">
                        {product.shortDescription}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#5A635D]">
                        {product.description}
                      </p>

                      <div className="mt-6">
                        <h3 className="font-sans text-xs font-semibold tracking-[0.15em] text-[#47784D] uppercase">
                          Common Applications
                        </h3>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {product.applications.map((app) => (
                            <li
                              key={app}
                              className="flex items-start gap-2 text-sm text-[#252A27]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#47784D]"
                                aria-hidden="true"
                              />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#DCE7D8] pt-5 sm:flex-row sm:items-center">
                      <p className="max-w-sm text-xs leading-relaxed text-[#5A635D]">
                        {product.availabilityNote}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleEnquireClick(product)}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#173D2B] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#102B1E]"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Honest Specification Transparency Notice */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#DCE7D8] bg-[#ECF2EA]/75 p-5 text-xs leading-relaxed text-[#5A635D] sm:text-sm">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#47784D]" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-[#173D2B]">Product Details &amp; Images:</strong>{' '}
              Detailed specifications, packing options, lead times and availability are
              shared directly on enquiry based on verified batch details and seasonal
              produce supply. Product photographs shown are illustrative visuals until
              genuine company photographs are provided.
            </p>
          </div>
        </div>
      </section>

      {/* General Product Enquiry Form */}
      <section id="product-enquiry" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeader
            align="center"
            eyebrow="Product Enquiry"
            title="Request Product Details or Bulk Supply Info"
            description="Select the product you are interested in and share your requirements. Our team will respond via email or phone."
          />

          <div className="mt-10 rounded-3xl border border-[#DCE7D8] bg-[#F7F5ED]/65 p-6 shadow-sm sm:p-10">
            <EnquiryForm
              key={enquiryProduct}
              mode="product"
              defaultProduct={enquiryProduct}
            />
          </div>
        </div>
      </section>
    </>
  );
}
