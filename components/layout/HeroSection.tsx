
export default function HeroSection() {
  return (
    <section className="bg-[#F5EFE5]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
            Welcome to KOFFA
          </p>

          <h1 className="max-w-xl text-5xl font-bold leading-tight text-[#30231E] md:text-7xl">
            Every cup tells a{" "}
            <span className="text-[#B98A61]">story.</span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 text-[#75665D]">
            Discover carefully selected coffee, beautifully crafted drinks
            and everything you need to enjoy your perfect cup.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/shop"
              className="rounded-full bg-[#30231E] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#B98A61]"
            >
              Explore our collection
            </a>

            <a
              href="/about"
              className="rounded-full border border-[#30231E] px-8 py-4 text-sm font-semibold text-[#30231E] transition hover:bg-[#30231E] hover:text-white"
            >
              Our story
            </a>
          </div>
        </div>

        <div className="relative min-h-[350px] overflow-hidden rounded-3xl bg-[#E5D7C4] md:min-h-[500px]">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=85"
            alt="Freshly prepared coffee on a wooden table"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute bottom-6 left-6 rounded-2xl bg-[#F5EFE5]/90 px-5 py-4 backdrop-blur">
            <p className="text-xs uppercase tracking-widest text-[#B98A61]">
              Made with care
            </p>
            <p className="mt-1 font-semibold text-[#30231E]">
              Your daily coffee moment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
