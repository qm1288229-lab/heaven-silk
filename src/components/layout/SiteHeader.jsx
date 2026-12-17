import BrandLogo from "../ui/BrandLogo.jsx";
import { sitePath } from "../../utils/sitePaths.js";

const marqueeItems = [
  {
    text: "Order & Inquiries on WhatsApp:",
    whatsapp: "03226620128",
  },
  {
    text: "Heaven Silk Skin Polish · Mild for Face & Body",
  },
  {
    text: "Fast Nationwide Delivery Across Pakistan",
  },
  {
    text: "WhatsApp Support:",
    whatsapp: "03226620128",
  },
];

function MarqueeTrack({ hidden = false }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {marqueeItems.map((item, index) => (
        <div
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xs font-medium tracking-wide sm:text-sm"
          key={`${item.text}-${index}`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-logo-orange"
          />
          <span className="text-stone-200">{item.text}</span>
          {item.whatsapp && (
            <a
              aria-label={
                hidden
                  ? undefined
                  : `Contact Heaven Silk on WhatsApp at ${item.whatsapp}`
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-logo-orange px-3 py-0.5 font-semibold text-stone-950 transition-all duration-300 hover:scale-105 hover:bg-orange-400 hover:shadow-sm"
              href={`https://wa.me/92${item.whatsapp.slice(1)}`}
              rel="noreferrer"
              tabIndex={hidden ? -1 : undefined}
              target="_blank"
            >
              <svg
                aria-hidden="true"
                className="h-3.5 w-3.5 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.18-4.96-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.14.17-.31.38-.44.51-.14.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.15.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
              </svg>
              <span>{item.whatsapp}</span>
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

export default function SiteHeader() {
  const links = [
    { label: "Home", href: `${sitePath()}#home` },
    { label: "Product", href: sitePath("products") },
    { label: "About Us", href: sitePath("about") },
    { label: "Reviews", href: sitePath("reviews") },
  ];

  return (
    <>
      <div
        aria-label="WhatsApp contact announcement"
        className="overflow-hidden border-b border-stone-800 bg-stone-950 py-2.5 text-white"
        role="region"
      >
        <div className="animate-marquee">
          <MarqueeTrack />
          <MarqueeTrack hidden />
        </div>
      </div>

      <header className="animate-slide-down relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-5 border-b border-stone-100 bg-white px-6 py-5 text-stone-900 sm:px-10 lg:px-14 lg:py-7">
        <a
          aria-label="Heaven Silk home"
          className="order-1 transition-transform duration-300 ease-out hover:scale-[1.03]"
          href={`${sitePath()}#home`}
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-medium text-stone-700 sm:order-2 sm:w-auto sm:gap-x-6 lg:gap-x-9"
        >
          {links.map((link) => (
            <a
              className="relative py-1 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-logo-orange after:transition-all after:duration-300 hover:text-logo-orange hover:after:w-full"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="order-2 rounded-full bg-logo-orange px-5 py-3 text-sm font-semibold text-stone-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-md sm:order-3 sm:px-7"
          href={sitePath("order")}
        >
          Order Now
        </a>
      </header>
    </>
  );
}
