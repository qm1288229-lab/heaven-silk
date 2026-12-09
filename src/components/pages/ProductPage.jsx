import { useEffect } from "react";
import SkinPolishVisual from "../ui/SkinPolishVisual.jsx";

export default function ProductPage({ product }) {
  useEffect(() => {
    document.title = `${product.name} | Heaven Silk`;
  }, [product.name]);

  return (
    <section
      aria-labelledby="product-detail-heading"
      className="mx-auto grid min-h-[65vh] max-w-7xl items-center gap-10 px-6 py-14 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-20"
    >
      <SkinPolishVisual
        alt={product.imageAlt}
        className="mx-auto max-h-[560px] w-full max-w-[440px] object-contain"
        loading="eager"
        src={product.image}
      />
      <div>
        <a
          className="text-sm font-semibold text-logo-orange hover:underline"
          href="/products#product"
        >
          ← Back to products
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
        <a
          className="mt-8 inline-flex rounded-full bg-logo-orange px-7 py-3.5 text-sm font-semibold text-stone-950 transition hover:shadow-md"
          href="/products#product"
        >
          Explore Skin Polish deals
        </a>
      </div>
    </section>
  );
}
