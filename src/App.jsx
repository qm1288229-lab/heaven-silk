import { useEffect } from "react";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import FeatureGrid from "./components/sections/FeatureGrid.jsx";
import Hero from "./components/sections/Hero.jsx";
import BrandSections from "./components/sections/BrandSections.jsx";
import ProductPage from "./components/pages/ProductPage.jsx";
import ReviewsPage from "./components/pages/ReviewsPage.jsx";
import OrderPage from "./components/pages/OrderPage.jsx";
import InstagramReelsSection from "./components/sections/InstagramReelsSection.jsx";
import { products } from "./data/products.js";

export default function App() {
  const requestedPath = new URLSearchParams(window.location.search).get("p");
  const basePath = import.meta.env.BASE_URL;
  const currentPath = requestedPath ?? window.location.pathname;
  const routePath = currentPath.startsWith(basePath)
    ? `/${currentPath.slice(basePath.length)}`
    : currentPath;
  const path = routePath.replace(/\/+$/, "") || "/";
  const productRoutes = {
    "/products/facial-blond-activator": products.activator,
    "/products/dust-free-bleach-powder": products.powder,
  };
  const product = productRoutes[path];
  const isProductsPage = path === "/products";
  const isAboutPage = path === "/about";
  const isReviewsPage = path === "/reviews";
  const isOrderPage = path === "/order";

  useEffect(() => {
    if (isOrderPage) {
      document.title = "Place Your Order | Heaven Silk";
    } else if (isProductsPage) {
      document.title = "Skin Polish Products & Deals | Heaven Silk";
    } else if (isAboutPage) {
      document.title = "About Heaven Silk | Skin Polish";
    }
  }, [isAboutPage, isOrderPage, isProductsPage]);

  return (
    <div className="min-h-screen bg-white font-sans text-stone-900">
      <div className="mx-auto max-w-[1536px] overflow-hidden bg-white">
        <SiteHeader />
        <main className="animate-fade-scale" key={path}>
          {product ? (
            <ProductPage product={product} />
          ) : isProductsPage ? (
            <>
              <Hero />
              <FeatureGrid />
            </>
          ) : isAboutPage ? (
            <>
              <h1 className="sr-only">About Heaven Silk</h1>
              <BrandSections
                productImageLoading="eager"
                products={products}
              />
            </>
          ) : isReviewsPage ? (
            <ReviewsPage />
          ) : isOrderPage ? (
            <OrderPage />
          ) : (
            <>
              <Hero />
              <FeatureGrid />
              <BrandSections products={products} />
              <InstagramReelsSection />
            </>
          )}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
