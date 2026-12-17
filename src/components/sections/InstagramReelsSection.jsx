import { useRef } from "react";

import Reveal from "../ui/Reveal.jsx";
import {
  instagramProfileUrl,
  instagramReels,
} from "../../data/instagramReels.js";

export default function InstagramReelsSection() {
  const reelsRef = useRef(null);

  function scrollReels(direction) {
    const reels = reelsRef.current;
    const firstCard = reels?.firstElementChild;
    if (!reels || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(reels).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    reels.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      aria-labelledby="instagram-reels-heading"
      className="bg-orange-50 px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center" direction="down">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-logo-orange">
            More from our community
          </p>
          <h2
            className="mt-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
            id="instagram-reels-heading"
          >
            Watch our Instagram Reels
          </h2>
          <p className="mt-4 leading-7 text-stone-600">
            Real Heaven Silk moments, shared on Instagram.
          </p>
        </Reveal>

        <Reveal className="relative mx-auto mt-8 max-w-4xl" delay={120}>
          {instagramReels.length > 1 && (
            <button
              aria-label="Show previous Instagram Reels"
              className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-orange-200 bg-white text-lg font-semibold text-stone-900 shadow-md transition-all duration-200 hover:scale-105 hover:border-logo-orange hover:bg-orange-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange sm:-left-3"
              onClick={() => scrollReels(-1)}
              type="button"
            >
              <span aria-hidden="true">←</span>
            </button>
          )}
          <div
            aria-label="Heaven Silk Instagram Reels"
            className={`hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-2 ${
              instagramReels.length === 1
                ? "justify-center px-2"
                : instagramReels.length === 2
                  ? "px-12 lg:justify-center"
                  : "px-12"
            }`}
            ref={reelsRef}
            role="region"
            tabIndex={0}
          >
            {instagramReels.map((reel) => (
              <article
                className="w-[min(92vw,360px)] shrink-0 snap-start overflow-hidden rounded-3xl border border-orange-200 bg-white p-3 shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-logo-orange hover:shadow-2xl sm:w-[360px]"
                key={reel.id}
              >
                <iframe
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="h-[540px] w-full rounded-2xl bg-orange-50"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={reel.embedUrl}
                  title={reel.label}
                />
                <a
                  className="mt-3 inline-flex w-full justify-center rounded-full bg-orange-50 px-4 py-3 text-sm font-semibold text-logo-orange transition-all duration-200 hover:bg-orange-100"
                  href={reel.postUrl ?? instagramProfileUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  View on Instagram
                </a>
              </article>
            ))}
          </div>
          {instagramReels.length > 1 && (
            <button
              aria-label="Show next Instagram Reels"
              className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-orange-200 bg-white text-lg font-semibold text-stone-900 shadow-md transition-all duration-200 hover:scale-105 hover:border-logo-orange hover:bg-orange-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange sm:-right-3"
              onClick={() => scrollReels(1)}
              type="button"
            >
              <span aria-hidden="true">→</span>
            </button>
          )}
        </Reveal>
      </div>
    </section>
  );
}
