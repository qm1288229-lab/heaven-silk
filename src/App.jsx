import { useEffect } from "react";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import FeatureGrid from "./components/sections/FeatureGrid.jsx";
import Hero from "./components/sections/Hero.jsx";
import BrandSections from "./components/sections/BrandSections.jsx";
import ProductPage from "./components/pages/ProductPage.jsx";
import ReviewsPage from "./components/pages/ReviewsPage.jsx";
import { products } from "./data/products.js";

export default function App() {
  const requestedPath = new URLSearchParams(window.location.search).get("p");
  const path = (requestedPath ?? window.location.pathname).replace(/\/+$/, "") || "/";
  const productRoutes = {
    "/products/facial-blond-activator": products.activator,
    "/products/dust-free-bleach-powder": products.powder,
  };
  const product = productRoutes[path];
  const isProductsPage = path === "/products";
  const isAboutPage = path === "/about";
  const isReviewsPage = path === "/reviews";
  const homePath = path === "/" ? "" : "/";

  useEffect(() => {
    if (isProductsPage) {
      document.title = "Skin Polish Products & Deals | Heaven Silk";
    } else if (isAboutPage) {
      document.title = "About Heaven Silk | Skin Polish";
    }
  }, [isAboutPage, isProductsPage]);

  return (
    <div className="min-h-screen bg-white text-stone-900">
      <div className="mx-auto max-w-[1536px] overflow-hidden bg-white">
        <SiteHeader homePath={homePath} />
        <main>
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
          ) : (
            <>
              <Hero />
              <FeatureGrid />
              <BrandSections products={products} />
            </>
          )}
        </main>
        <SiteFooter homePath={homePath} />
      </div>
    </div>
  );
}
