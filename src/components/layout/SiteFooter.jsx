import BrandLogo from "../ui/BrandLogo.jsx";
import { deals } from "../../data/deals.js";
import { sitePath } from "../../utils/sitePaths.js";

const pages = [
  { label: "Home", href: `${sitePath()}#home` },
  { label: "Product", href: sitePath("products") },
  { label: "About Us", href: sitePath("about") },
  { label: "Reviews", href: sitePath("reviews") },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-orange-200 bg-white text-stone-900">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:px-10 lg:grid-cols-2 lg:px-14 xl:grid-cols-[1.25fr_1fr_1.2fr_0.8fr]">
        <div>
          <a aria-label="Heaven Silk home" href={`${sitePath()}#home`}>
            <BrandLogo />
          </a>
          <p className="mt-5 max-w-xs text-sm leading-6 text-stone-600">
            Skin Polish with a facial blond activator and dust-free powder.
          </p>
          <a
            className="mt-4 inline-block text-sm font-medium text-logo-orange underline decoration-logo-orange underline-offset-4 hover:underline-offset-2"
            href="https://www.heavensilk.pk"
            rel="noreferrer"
            target="_blank"
          >
            www.heavensilk.pk
          </a>
        </div>

        <div>
          <h2 className="text-base font-bold text-logo-orange">Skin Polish</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-600">
            <li>Facial Blond Activator · 200 ml</li>
            <li>Dust-Free Bleach Powder · 100 ml</li>
            <li>Mild for face &amp; body</li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-bold text-logo-orange">Deals</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-600">
            {deals.map((deal) => (
              <li key={deal.id}>
                <a
                  className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-logo-orange"
                  href={deal.orderHref}
                >
                  {deal.name} · {deal.productName} · {deal.price}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-base font-bold text-logo-orange">Pages</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-600">
            {pages.map((page) => (
              <li key={page.label}>
                <a
                  className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-logo-orange"
                  href={page.href}
                >
                  {page.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="bg-logo-orange">
        <p className="mx-auto max-w-7xl px-6 py-4 text-xs text-stone-950 sm:px-10 lg:px-14">
          Heaven Silk · Healthy skin, Beautiful you
        </p>
      </div>
    </footer>
  );
}
