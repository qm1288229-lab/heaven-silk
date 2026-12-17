import { useEffect } from "react";
import SkinPolishVisual from "../ui/SkinPolishVisual.jsx";
import { sitePath } from "../../utils/sitePaths.js";

export default function ProductPage({ product }) {
  useEffect(() => {
    document.title = `${product.name} | Heaven Silk`;
  }, [product.name]);

  return (
    <section
      aria-labelledby="product-detail-heading"
      className="mx-auto grid min-h-[65vh] max-w-7xl items-center gap-10 px-6 py-14 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-20"
    >
      <div className="animate-slide-in mx-auto flex w-full max-w-[460px] items-center justify-center">
        <div className="group overflow-hidden rounded-3xl border-2 border-orange-300 bg-white p-5 shadow-[0_18px_45px_-12px_rgba(28,25,23,0.16),0_8px_20px_-8px_rgba(255,121,0,0.2)] ring-1 ring-orange-200/80 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-logo-orange hover:shadow-2xl hover:ring-4 hover:ring-orange-100 sm:p-6">
          <SkinPolishVisual
            alt={product.imageAlt}
            className="mx-auto max-h-[520px] w-full max-w-[400px] rounded-2xl bg-white object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            loading="eager"
            src={product.image}
          />
        </div>
      </div>
      <div className="animate-rise-in">
        <a
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-logo-orange transition-transform duration-200 hover:-translate-x-0.5 hover:underline"
          href={`${sitePath("products")}#product`}
        >
          <span aria-hidden="true">←</span> Back to products
        </a>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-logo-orange">
          Heaven Silk Skin Polish
        </p>
        <h1
          className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
          id="product-detail-heading"
        >
          {product.name}
        </h1>
        <p className="mt-6 text-lg leading-8 text-stone-600">
          {product.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            className="group/btn inline-flex items-center rounded-full bg-logo-orange px-7 py-3.5 text-sm font-semibold text-stone-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-md"
            href={`${sitePath("products")}#product`}
          >
            <span>Explore Skin Polish deals</span>
            <span
              aria-hidden="true"
              className="ml-2 inline-block transition-transform duration-300 group-hover/btn:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
