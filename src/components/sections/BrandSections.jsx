import { useState } from "react";
import Reveal from "../ui/Reveal.jsx";
import SkinPolishVisual from "../ui/SkinPolishVisual.jsx";
import { imagePath } from "../../utils/sitePaths.js";

export default function BrandSections({
  products,
  productImageLoading = "lazy",
}) {
  const productSlides = Object.values(products);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const activeProduct = productSlides[activeProductIndex];

  function showProduct(index) {
    setActiveProductIndex(
      (index + productSlides.length) % productSlides.length,
    );
  }

  return (
    <>
      <section
        aria-labelledby="about-heading"
        className="bg-orange-50 px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
        id="about"
      >
        <div className="mx-auto max-w-7xl">
          <div
            aria-label="Heaven Silk Skin Polish products"
            className="mx-auto max-w-5xl"
            role="group"
          >
            <Reveal className="text-center" direction="down">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-logo-orange">
                Get to know the routine
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                Our Skin Polish products
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <article
                aria-live="polite"
                className="group animate-fade-scale mt-8 grid overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-logo-orange hover:shadow-xl md:grid-cols-[0.9fr_1.1fr]"
                key={activeProduct.href}
              >
              <a
                aria-label={`View ${activeProduct.name} details`}
                className="flex items-center justify-center bg-white p-5 sm:p-8"
                href={activeProduct.href}
              >
                <SkinPolishVisual
                  alt={activeProduct.imageAlt}
                  className="h-72 w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] sm:h-96"
                  loading={productImageLoading}
                  src={activeProduct.image}
                />
              </a>
              <div className="flex flex-col items-start justify-center p-6 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-logo-orange">
                  Product {activeProductIndex + 1} of {productSlides.length}
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-snug text-stone-900 sm:text-3xl">
                  {activeProduct.name}
                </h3>
                <p className="mt-4 leading-7 text-stone-600">
                  {activeProduct.description}
                </p>
                <a
                  className="mt-6 inline-flex rounded-full bg-logo-orange px-6 py-3 text-sm font-semibold text-stone-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-md"
                  href={activeProduct.href}
                >
                  View product details
                </a>
              </div>
              </article>
            </Reveal>

            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                aria-label="Show previous product"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-logo-orange text-lg font-semibold text-stone-950 transition-all duration-200 hover:scale-105 hover:bg-orange-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange"
                onClick={() => showProduct(activeProductIndex - 1)}
                type="button"
              >
                <span aria-hidden="true">←</span>
              </button>
              <div aria-label="Choose a product" className="flex items-center gap-2">
                {productSlides.map((product, index) => (
                  <button
                    aria-label={`Show product ${index + 1}: ${product.name}`}
                    aria-pressed={index === activeProductIndex}
                    className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange ${
                      index === activeProductIndex
                        ? "w-7 bg-logo-orange"
                        : "w-2.5 bg-orange-300 hover:bg-logo-orange"
                    }`}
                    key={product.href}
                    onClick={() => showProduct(index)}
                    type="button"
                  />
                ))}
              </div>
              <button
                aria-label="Show next product"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-logo-orange text-lg font-semibold text-stone-950 transition-all duration-200 hover:scale-105 hover:bg-orange-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange"
                onClick={() => showProduct(activeProductIndex + 1)}
                type="button"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="mt-20 grid items-center gap-10 border-t border-orange-200 pt-16 lg:grid-cols-2">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-logo-orange">
                A softer kind of skincare
              </p>
              <h2
                className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight text-stone-900 sm:text-4xl"
                id="about-heading"
              >
                Made with nature. Made for you.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-stone-700">
                Heaven Silk Skin Polish pairs an activator with a dust-free
                powder for a simple at-home routine. Both products are labeled
                mild for face and body.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <img
                alt="Heaven Silk Skin Polish feature graphic showing the bottle pair and product highlights"
                className="mx-auto w-full max-w-[520px] rounded-2xl border border-orange-200/80 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-logo-orange hover:shadow-xl"
                height="1080"
                loading="lazy"
                src={imagePath("skin-polish-features.jpg")}
                width="1080"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
