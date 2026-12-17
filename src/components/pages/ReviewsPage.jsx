import { useEffect, useRef, useState } from "react";
import { imagePath } from "../../utils/sitePaths.js";
import InstagramReelsSection from "../sections/InstagramReelsSection.jsx";

const reviews = [
  {
    quote:
      "The packaging is so elegant, and the products inside are just as impressive. The gentle exfoliant and nourishing formula leave my skin feeling smooth and radiant.",
    image: imagePath("customer-review-unboxing.jpg"),
    imageAlt: "Customer-shared photo of the Heaven Silk Skin Polish set",
    customer: "Heaven Silk customer",
  },
  {
    quote:
      "The packaging is simple, stylish, and feels absolutely luxurious. The result is immediate: skin becomes brighter, softer, and silky smooth.",
    image: imagePath("customer-review-skin-polish.jpg"),
    imageAlt: "Image shared with a Heaven Silk Skin Polish review post",
    customer: "Heaven Silk customer",
  },
  {
    quote: "This Skin Polish is very good, and the texture is smooth.",
    image: imagePath("skin-polish-set.jpg"),
    imageAlt: "Heaven Silk Skin Polish product set",
    customer: "Heaven Silk customer",
  },
];

function goToReviewSlide(slider, index) {
  const firstCard = slider?.firstElementChild;
  if (!slider || !firstCard) return 0;

  const gap = Number.parseFloat(window.getComputedStyle(slider).columnGap) || 0;
  const step = firstCard.getBoundingClientRect().width + gap;
  const maxIndex = Math.max(
    0,
    Math.round((slider.scrollWidth - slider.clientWidth) / step),
  );
  const slideCount = maxIndex + 1;
  const targetIndex = ((index % slideCount) + slideCount) % slideCount;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  slider.scrollTo({
    left: targetIndex * step,
    behavior: reducedMotion ? "auto" : "smooth",
  });
  return targetIndex;
}

export default function ReviewsPage() {
  const sliderRef = useRef(null);
  const activeSlideRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    document.title = "Customer Reviews | Heaven Silk";
  }, []);

  useEffect(() => {
    if (
      isPaused ||
      isHovered ||
      isFocused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      activeSlideRef.current = goToReviewSlide(
        sliderRef.current,
        activeSlideRef.current + 1,
      );
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, [isFocused, isHovered, isPaused]);

  function scrollReviews(direction) {
    activeSlideRef.current = goToReviewSlide(
      sliderRef.current,
      activeSlideRef.current + direction,
    );
  }

  return (
    <>
      <section
        aria-labelledby="reviews-heading"
        className="bg-orange-50 px-6 py-14 sm:px-10 sm:py-20 lg:px-14"
      >
        <div
          className="mx-auto max-w-7xl"
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }
          }}
          onFocusCapture={() => setIsFocused(true)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
        <div className="animate-rise-in mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-logo-orange">
            From our customers
          </p>
          <h1
            className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
            id="reviews-heading"
          >
            Heaven Silk Reviews
          </h1>
          <p className="mt-4 leading-7 text-stone-600">
            Customer experiences with Heaven Silk Skin Polish.
          </p>
        </div>

        <div
          aria-label="Customer reviews"
          aria-roledescription="carousel"
          className="hide-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth"
          onScroll={() => {
            const slider = sliderRef.current;
            const firstCard = slider?.firstElementChild;
            if (slider && firstCard) {
              const gap =
                Number.parseFloat(window.getComputedStyle(slider).columnGap) ||
                0;
              activeSlideRef.current = Math.round(
                slider.scrollLeft /
                  (firstCard.getBoundingClientRect().width + gap),
              );
            }
          }}
          ref={sliderRef}
          role="region"
          tabIndex={0}
        >
          {reviews.map((review, index) => (
            <article
              aria-roledescription="slide"
              className="group animate-rise-in min-w-full snap-start overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-logo-orange hover:shadow-xl md:min-w-[calc(50%_-_12px)] sm:grid sm:grid-cols-[0.8fr_1.2fr]"
              key={review.quote}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <img
                alt={review.imageAlt}
                className="h-64 w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 sm:h-full sm:min-h-72"
                loading="lazy"
                src={review.image}
              />
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-logo-orange">
                  Customer review
                </p>
                <blockquote className="mt-4 text-base leading-7 text-stone-700">
                  “{review.quote}”
                </blockquote>
                <p className="mt-5 text-sm font-semibold text-stone-500">
                  {review.customer}
                </p>
              </div>
            </article>
          ))}
          <article
            aria-roledescription="slide"
            className="animate-rise-in flex min-h-64 min-w-full snap-start flex-col items-center justify-center rounded-3xl border border-dashed border-orange-300 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:min-w-[calc(50%_-_12px)]"
            style={{ animationDelay: `${reviews.length * 90}ms` }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-logo-orange">
              Your story matters
            </p>
            <h2 className="mt-3 text-xl font-bold text-stone-900">
              More customer reviews coming soon
            </h2>
          </article>
        </div>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            aria-label="Show previous reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-logo-orange text-lg font-semibold text-stone-950 transition duration-200 hover:scale-105 hover:bg-orange-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange"
            onClick={() => scrollReviews(-1)}
            type="button"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            aria-label={isPaused ? "Resume reviews" : "Pause reviews"}
            aria-pressed={isPaused}
            className="rounded-full px-3 py-2 text-sm font-semibold text-stone-950 transition duration-200 hover:scale-105 hover:bg-orange-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange"
            onClick={() => {
              setIsPaused((paused) => !paused);
              setIsFocused(false);
            }}
            type="button"
          >
            {isPaused ? "Play" : "Pause"}
          </button>
          <p className="text-sm text-stone-600">Swipe or use arrows to explore</p>
          <button
            aria-label="Show next reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-logo-orange text-lg font-semibold text-stone-950 transition duration-200 hover:scale-105 hover:bg-orange-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange"
            onClick={() => scrollReviews(1)}
            type="button"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        </div>
      </section>
      <InstagramReelsSection />
    </>
  );
}
