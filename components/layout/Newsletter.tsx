
export default function Newsletter() {
  return (
    <section className="bg-[#E5D7C4] px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
          Stay in the loop
        </p>

        <h2 className="text-4xl font-bold text-[#30231E] md:text-5xl">
          A little KOFFA in your inbox.
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-[#75665D]">
          Subscribe to hear about our latest drinks, delicious treats,
          special offers and everything happening at KOFFA.
        </p>

        <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email address"
            required
            className="min-w-0 flex-1 rounded-full border border-[#D0BDA5] bg-[#F5EFE5] px-6 py-4 text-sm text-[#30231E] outline-none focus:border-[#B98A61]"
          />

          <button
            type="submit"
            className="rounded-full bg-[#30231E] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#B98A61]"
          >
            Subscribe
          </button>
        </form>

        <p className="mt-4 text-xs text-[#75665D]">
          We respect your inbox. No spam, just good things.
        </p>
      </div>
    </section>
  );
}
