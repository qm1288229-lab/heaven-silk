import Button from "../ui/Button.jsx";
import SkinPolishVisual from "../ui/SkinPolishVisual.jsx";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 bg-white px-6 pb-16 pt-10 sm:px-10 sm:pb-20 lg:grid-cols-[0.92fr_1.08fr] lg:px-14 lg:py-14"
      id="home"
    >
      <div className="max-w-2xl">
        <div className="animate-slide-down mb-7 inline-flex items-center gap-3 rounded-full border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-semibold text-stone-800 sm:text-base">
          <span
            aria-hidden="true"
            className="animate-soft-pulse h-2.5 w-2.5 rounded-full bg-logo-orange"
          />
          Heaven Silk Skin Polish
        </div>

        <h1
          className="animate-slide-up text-4xl font-bold leading-[1.12] tracking-tight text-stone-950 sm:text-5xl lg:text-6xl"
          id="hero-title"
          style={{ animationDelay: "90ms" }}
        >
          A silky-smooth glow, made simple.
        </h1>
        <p
          className="animate-slide-up mt-6 max-w-xl text-base leading-7 text-stone-600 sm:text-lg sm:leading-8"
          style={{ animationDelay: "180ms" }}
        >
          Deeply exfoliates for a soft, silky touch and a naturally radiant
          look. Gentle care for your everyday beauty ritual.
        </p>
        <div
          className="animate-slide-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-stone-600"
          style={{ animationDelay: "260ms" }}
        >
          <span>Mild for face &amp; body</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-logo-orange" />
          <span>Activator + dust-free powder</span>
        </div>
        <div
          className="animate-slide-up"
          style={{ animationDelay: "340ms" }}
        >
          <Button
            className="group mt-9 !rounded-full !bg-logo-orange !px-9 !py-4 !text-base !font-semibold !text-stone-950 transition-all duration-300 hover:-translate-y-0.5 hover:!bg-orange-400 hover:!shadow-lg hover:!shadow-orange-200"
            href="#product"
          >
            <span>Shop Skin Polish</span>
            <span
              aria-hidden="true"
              className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Button>
        </div>
      </div>

      <div className="animate-slide-in mx-auto flex w-full max-w-[620px] items-center justify-center">
        <div className="animate-float-gentle">
          <div className="group overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-4 shadow-[0_12px_36px_-12px_rgba(28,25,23,0.14)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-stone-300 hover:bg-white hover:shadow-[0_28px_60px_-12px_rgba(28,25,23,0.24)] sm:p-6">
            <SkinPolishVisual
              alt="Heaven Silk Skin Polish activator and powder set"
              className="max-h-[540px] w-full max-w-[400px] rounded-2xl bg-white object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
