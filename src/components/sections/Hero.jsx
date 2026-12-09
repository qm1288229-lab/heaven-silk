import Button from "../ui/Button.jsx";
import SkinPolishVisual from "../ui/SkinPolishVisual.jsx";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 bg-white px-6 pb-16 pt-10 sm:px-10 sm:pb-20 lg:grid-cols-[0.92fr_1.08fr] lg:px-14 lg:py-14"
      id="home"
    >
      <div className="animate-rise-in max-w-2xl">
        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-semibold text-stone-800 sm:text-base">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-logo-orange"
          />
          Heaven Silk Skin Polish
        </div>

        <h1
          className="text-4xl font-bold leading-[1.12] tracking-tight text-stone-950 sm:text-5xl lg:text-6xl"
          id="hero-title"
        >
          A silky-smooth glow, made simple.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-stone-600 sm:text-lg sm:leading-8">
          Deeply exfoliates for a soft, silky touch and a naturally radiant
          look. Gentle care for your everyday beauty ritual.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-stone-600">
          <span>Mild for face &amp; body</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-logo-orange" />
          <span>Activator + dust-free powder</span>
        </div>
        <Button
          className="mt-9 !rounded-full !bg-logo-orange !px-9 !py-4 !text-base !font-semibold !text-stone-950 hover:!shadow-md"
          href="#product"
        >
          Shop Skin Polish
        </Button>
      </div>

      <div className="animate-slide-in mx-auto flex w-full max-w-[620px] items-center justify-center">
        <SkinPolishVisual
          alt="Heaven Silk Skin Polish activator and powder set"
          className="max-h-[560px] w-full max-w-[400px] rounded-2xl object-contain shadow-xl transition-transform duration-500 hover:scale-[1.02]"
          loading="eager"
        />
      </div>
    </section>
  );
}
