import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { SEO } from '../components/SEO';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found | Ecoera Enterprises"
        description="The page you requested could not be found on the Ecoera Enterprises website."
        path="/404"
      />
      <section className="flex min-h-[70vh] items-center justify-center bg-[#F7F5ED] px-5 pt-28 pb-20 text-center">
        <div className="max-w-lg">
          <p className="font-serif text-7xl font-medium text-[#C6A15B]">404</p>
          <h1 className="mt-3 font-serif text-3xl font-medium text-[#173D2B] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5A635D] sm:text-base">
            The page you are looking for may have moved or is no longer available. Use the
            links below to return to the Ecoera Enterprises homepage or browse our
            products.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#173D2B] px-6 py-3 text-sm font-medium text-white hover:bg-[#102B1E]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE7D8] bg-white px-6 py-3 text-sm font-medium text-[#173D2B] hover:border-[#47784D]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>View Products</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
