
const products = [
  {
    name: "Classic Cappuccino",
    category: "Hot Coffee",
    price: "₦4,500",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=85",
  },
  {
    name: "Iced Caramel Latte",
    category: "Iced Coffee",
    price: "₦5,500",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85",
  },
  {
    name: "Classic Espresso",
    category: "Hot Coffee",
    price: "₦3,000",
    image:
      "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=85",
  },
  {
    name: "Chocolate Mocha",
    category: "Specialty Coffee",
    price: "₦5,000",
    image:
      "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&q=85",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
              Made for your moments
            </p>

            <h2 className="text-4xl font-bold text-[#30231E] md:text-5xl">
              Our favourites<span className="text-[#B98A61]">.</span>
            </h2>

            <p className="mt-4 max-w-md text-[#75665D]">
              Discover carefully crafted coffee for every mood and moment.
            </p>
          </div>

          <a
            href="/shop"
            className="text-sm font-semibold text-[#30231E] underline underline-offset-4 hover:text-[#B98A61]"
          >
            View all coffee
          </a>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.name} className="group">
              <div className="relative h-72 overflow-hidden rounded-2xl bg-[#E5D7C4]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-5">
                <p className="text-xs uppercase tracking-widest text-[#B98A61]">
                  {product.category}
                </p>

                <h3 className="mt-2 text-lg font-semibold text-[#30231E]">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-center justify-between">
                  <p className="font-semibold text-[#30231E]">
                    {product.price}
                  </p>

                  <button className="rounded-full border border-[#30231E] px-4 py-2 text-xs font-semibold transition hover:bg-[#30231E] hover:text-white">
                    Add to bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
