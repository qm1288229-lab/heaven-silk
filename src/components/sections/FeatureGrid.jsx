import Reveal from "../ui/Reveal.jsx";
import SkinPolishVisual from "../ui/SkinPolishVisual.jsx";
import { deals } from "../../data/deals.js";

export default function FeatureGrid() {
  return (
    <section aria-labelledby="product-heading" className="bg-white" id="product">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
        <Reveal className="mb-10 text-center" direction="down">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-logo-orange">
            Heaven Silk Skin Polish
          </p>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
            id="product-heading"
          >
            Choose your deal
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-stone-600">
            Choose a complete kit or order either bottle separately.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {deals.map((deal, index) => (
            <Reveal
              as="article"
              className="group flex flex-col items-center rounded-3xl border border-orange-200 bg-white p-5 text-center shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-logo-orange hover:shadow-2xl sm:p-6"
              delay={index * 110}
              key={deal.name}
            >
              <span className="rounded-full bg-orange-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-logo-orange transition-colors duration-300 group-hover:bg-logo-orange group-hover:text-stone-950">
                {deal.name}
              </span>
              {deal.id === "kit" ? (
                <div
                  aria-label="One Heaven Silk Skin Polish kit"
                  className="my-5 flex min-h-48 w-full items-center justify-center gap-1"
                  role="group"
                >
                  <div
                    aria-label="Skin Polish kit"
                    className="flex shrink-0 items-center -space-x-2"
                    role="group"
                  >
                    <SkinPolishVisual
                      alt="Facial Blond Activator bottle"
                      className="h-32 w-12 rounded-md bg-white object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      src={deal.activatorImage}
                    />
                    <SkinPolishVisual
                      alt="Dust-Free Bleach Powder bottle"
                      className="h-32 w-12 rounded-md bg-white object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      src={deal.powderImage}
                    />
                  </div>
                </div>
              ) : (
                <div className="my-5 flex min-h-48 w-full items-center justify-center">
                  <SkinPolishVisual
                    alt={deal.imageAlt}
                    className="h-48 w-36 rounded-md bg-white object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    src={deal.image}
                  />
                </div>
              )}
              <h3 className="text-xl font-bold text-stone-900">
                {deal.productName}
              </h3>
              <p className="mt-2 text-sm text-stone-500">
                {deal.description}
              </p>
              <p className="mt-4 text-2xl font-extrabold text-logo-orange">
                {deal.price}
              </p>
              <a
                aria-label={`Order now: ${deal.productName}`}
                className="group/btn mt-5 inline-flex items-center rounded-full bg-logo-orange px-6 py-3 text-sm font-semibold text-stone-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-md"
                href={deal.orderHref}
              >
                <span>Order Now</span>
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block transition-transform duration-300 group-hover/btn:translate-x-1"
                >
                  →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
