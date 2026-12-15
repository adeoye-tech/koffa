
const categories = [
  {
    name: "Hot Coffee",
    slug: "hot-coffee",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=700&q=85",
  },
  {
    name: "Iced Coffee",
    slug: "iced-coffee",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=85",
  },
  {
    name: "Milkshakes",
    slug: "milkshakes",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700&q=85",
  },
  {
    name: "Smoothies",
    slug: "smoothies",
    image:
      "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=700&q=85",
  },
  {
    name: "Specialty Drinks",
    slug: "specialty-drinks",
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=700&q=85",
  },
  {
    name: "Refreshers",
    slug: "refreshers",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700&q=85",
  },
  {
    name: "Cakes & Pastries",
    slug: "cakes-pastries",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=85",
  },
  {
    name: "Snacks & Sandwiches",
    slug: "snacks-sandwiches",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700&q=85",
  },
];

export default function ShopCategories() {
  return (
    <section className="bg-[#F5EFE5] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
            Explore our menu
          </p>

          <h2 className="text-4xl font-bold text-[#30231E] md:text-5xl">
            Something for everyone.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[#75665D]">
            From freshly brewed coffee to delicious treats,
            find something you'll love.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="group"
            >
              <div className="h-48 overflow-hidden rounded-2xl bg-[#E5D7C4] sm:h-56">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <h3 className="mt-4 text-center font-semibold text-[#30231E] transition group-hover:text-[#B98A61]">
                {category.name}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
