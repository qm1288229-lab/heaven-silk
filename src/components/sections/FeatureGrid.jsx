import SkinPolishVisual from "../ui/SkinPolishVisual.jsx";

const deals = [
  {
    name: "Deal 1",
    quantity: "1 Skin Polish",
    price: "Rs. 1,500",
    image: "/images/skin-polish-set.jpg",
    imageAlt: "Heaven Silk Skin Polish activator and powder set",
  },
  {
    name: "Deal 2",
    quantity: "2 Skin Polishes",
    price: "Rs. 2,500",
    image: "/images/skin-polish-set.jpg",
    imageAlt: "Heaven Silk Skin Polish activator and powder set",
    productHref: "/products/facial-blond-activator",
    productLinkLabel: "View activator details",
  },
  {
    name: "Deal 3",
    quantity: "3 Skin Polishes",
    price: "Rs. 3,200",
    image: "/images/skin-polish-set.jpg",
    imageAlt: "Heaven Silk Skin Polish activator and powder set",
    productHref: "/products/dust-free-bleach-powder",
    productLinkLabel: "View powder details",
  },
];

export default function FeatureGrid() {
  return (
    <section aria-labelledby="product-heading" className="bg-white" id="product">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
        <div className="mb-10 text-center">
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
            Every Skin Polish set includes the activator and dust-free powder.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {deals.map((deal, index) => (
            <article
              className="group animate-rise-in flex flex-col items-center rounded-3xl border border-orange-200 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-logo-orange hover:shadow-xl sm:p-6"
              key={deal.name}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="rounded-full bg-orange-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-logo-orange">
                {deal.name}
              </span>
              {deal.productHref ? (
                <a
                  aria-label={deal.productLinkLabel}
                  className="my-5"
                  href={deal.productHref}
                >
                  <SkinPolishVisual
                    alt={deal.imageAlt}
                    className="h-48 w-auto max-w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-105 sm:h-52"
                    src={deal.image}
                  />
                </a>
              ) : (
                <SkinPolishVisual
                  alt={deal.imageAlt}
                  className="my-5 h-48 w-auto max-w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-105 sm:h-52"
                  src={deal.image}
                />
              )}
              <h3 className="text-xl font-bold text-stone-900">{deal.quantity}</h3>
              <p className="mt-2 text-sm text-stone-500">
                Complete activator + powder set
              </p>
              <p className="mt-4 text-2xl font-extrabold text-logo-orange">
                {deal.price}
              </p>
              {deal.productHref && (
                <a
                  className="mt-4 text-sm font-semibold text-logo-orange underline decoration-logo-orange underline-offset-4 hover:underline-offset-2"
                  href={deal.productHref}
                >
                  {deal.productLinkLabel}
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
