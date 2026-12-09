import BrandLogo from "../ui/BrandLogo.jsx";

export default function SiteHeader({ homePath = "" }) {
  const links = [
    { label: "Home", href: `${homePath}#home` },
    { label: "Product", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Reviews", href: "/reviews" },
  ];

  return (
    <header className="relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-5 bg-white px-6 py-6 text-stone-900 sm:px-10 lg:px-14 lg:py-8">
      <a
        aria-label="Heaven Silk home"
        className="order-1 transition-transform duration-300 hover:scale-[1.03]"
        href={`${homePath}#home`}
      >
        <BrandLogo />
      </a>

      <nav
        aria-label="Main navigation"
        className="order-3 flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-medium text-stone-700 sm:order-2 sm:w-auto sm:gap-x-6 lg:gap-x-9"
      >
        {links.map((link) => (
          <a
            className="transition-colors hover:text-logo-orange"
            href={link.href}
            key={link.label}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        className="order-2 rounded-full bg-logo-orange px-5 py-3 text-sm font-semibold text-stone-950 transition hover:shadow-md sm:order-3 sm:px-7"
        href="/products#product"
      >
        Shop Now
      </a>
    </header>
  );
}
