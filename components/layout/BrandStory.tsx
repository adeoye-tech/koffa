
export default function BrandStory() {
  return (
    <section className="bg-[#30231E] px-6 py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200&q=85"
            alt="Warm and welcoming specialty coffee shop"
            className="h-[400px] w-full object-cover md:h-[500px]"
          />
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
            A little about us
          </p>

          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            More than coffee.
            <span className="text-[#B98A61]"> It's an experience.</span>
          </h2>

          <p className="mt-6 leading-8 text-[#E5D7C4]">
            At KOFFA, we believe every great day can begin with a great cup.
            We bring together carefully crafted coffee, refreshing drinks
            and delicious treats to make your everyday moments special.
          </p>

          <p className="mt-4 leading-8 text-[#E5D7C4]">
            Whether you're meeting friends, taking a break or simply
            treating yourself, there's always something waiting for you.
          </p>

          <a
            href="/about"
            className="mt-8 inline-block rounded-full bg-[#B98A61] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#F5EFE5] hover:text-[#30231E]"
          >
            Discover our story
          </a>
        </div>
      </div>
    </section>
  );
}
