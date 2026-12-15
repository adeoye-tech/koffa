
"use client";

import { useEffect, useState } from "react";

const categories = [
  { name: "All", slug: "all" },
  { name: "Hot Coffee", slug: "hot-coffee" },
  { name: "Iced Coffee", slug: "iced-coffee" },
  { name: "Milkshakes", slug: "milkshakes" },
  { name: "Smoothies", slug: "smoothies" },
  { name: "Specialty Drinks", slug: "specialty-drinks" },
  { name: "Refreshers", slug: "refreshers" },
  { name: "Cakes & Pastries", slug: "cakes-pastries" },
  { name: "Snacks & Sandwiches", slug: "snacks-sandwiches" },
];

const products = [
  {
    name: "Classic Cappuccino",
    category: "Hot Coffee",
    type: "Cappuccino",
    description: "Rich espresso with steamed milk and silky foam.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=85",
  },
  {
    name: "Vanilla Cappuccino",
    category: "Hot Coffee",
    type: "Cappuccino",
    description: "Our classic cappuccino with smooth vanilla flavour.",
    price: 4000,
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&q=85",
  },
  {
    name: "Caramel Cappuccino",
    category: "Hot Coffee",
    type: "Cappuccino",
    description: "Creamy cappuccino with sweet caramel.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=85",
  },
  {
    name: "Classic Latte",
    category: "Hot Coffee",
    type: "Latte",
    description: "Espresso blended with creamy steamed milk.",
    price: 4000,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85",
  },
  {
    name: "Vanilla Latte",
    category: "Hot Coffee",
    type: "Latte",
    description: "A smooth latte with a touch of vanilla.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85",
  },
  {
    name: "Hazelnut Latte",
    category: "Hot Coffee",
    type: "Latte",
    description: "A rich latte with delicious hazelnut flavour.",
    price: 4800,
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=85",
  },
  {
    name: "Single Espresso",
    category: "Hot Coffee",
    type: "Espresso",
    description: "A concentrated shot of freshly brewed coffee.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=85",
  },
  {
    name: "Double Espresso",
    category: "Hot Coffee",
    type: "Espresso",
    description: "A double shot for a stronger coffee experience.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=85",
  },
  {
    name: "Classic Mocha",
    category: "Hot Coffee",
    type: "Mocha",
    description: "Espresso, chocolate and steamed milk.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&q=85",
  },
  {
    name: "Iced Caramel Latte",
    category: "Iced Coffee",
    type: "Iced Latte",
    description: "Chilled espresso, milk and caramel.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85",
  },
  {
    name: "Iced Vanilla Latte",
    category: "Iced Coffee",
    type: "Iced Latte",
    description: "Cold, creamy vanilla coffee.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=85",
  },
  {
    name: "Chocolate Milkshake",
    category: "Milkshakes",
    type: "Milkshake",
    description: "Thick chocolate milkshake topped with cream.",
    price: 5500,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=85",
  },
  {
    name: "Strawberry Milkshake",
    category: "Milkshakes",
    type: "Milkshake",
    description: "Creamy milkshake with strawberry flavour.",
    price: 5500,
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800&q=85",
  },
  {
    name: "Oreo Milkshake",
    category: "Milkshakes",
    type: "Milkshake",
    description: "A delicious blend of milk and chocolate cookies.",
    price: 6000,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=85",
  },
  {
    name: "Mango Smoothie",
    category: "Smoothies",
    type: "Smoothie",
    description: "A refreshing tropical mango blend.",
    price: 5000,
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&q=85",
  },
  {
    name: "Strawberry Banana Smoothie",
    category: "Smoothies",
    type: "Smoothie",
    description: "Strawberry and banana blended together.",
    price: 5500,
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800&q=85",
  },
];

export default function ShopMenu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("All");

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("category");

    const selected = categories.find((category) => category.slug === slug);

    if (selected) {
      setActiveCategory(selected.name);
    }
  }, []);

  const availableTypes = [
    "All",
    ...new Set(
      products
        .filter((product) => product.category === activeCategory)
        .map((product) => product.type)
    ),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const matchesType =
      activeType === "All" || product.type === activeType;

    return matchesCategory && matchesType;
  });

  function changeCategory(category: string) {
    setActiveCategory(category);
    setActiveType("All");
  }

  return (
    <section className="min-h-screen bg-[#F5EFE5] px-6 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
            Discover KOFFA
          </p>

          <h1 className="text-4xl font-bold text-[#30231E] md:text-6xl">
            Our Menu<span className="text-[#B98A61]">.</span>
          </h1>

          <p className="mt-4 text-[#75665D]">
            Find your favourite drinks and delicious treats.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category.slug}
              onClick={() => changeCategory(category.name)}
              className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                activeCategory === category.name
                  ? "bg-[#30231E] text-white"
                  : "border border-[#D0BDA5] text-[#30231E] hover:bg-[#E5D7C4]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {availableTypes.length > 1 && (
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {availableTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  activeType === type
                    ? "bg-[#B98A61] text-white"
                    : "bg-white text-[#30231E] hover:bg-[#E5D7C4]"
                }`}
              >
                {type === "All" ? "All varieties" : type}
              </button>
            ))}
          </div>
        )}

        <p className="mb-6 text-sm text-[#75665D]">
          Showing {filteredProducts.length} products
        </p>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <div
                key={product.name}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-64 overflow-hidden bg-[#E5D7C4]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#B98A61]">
                    {product.type}
                  </p>

                  <h2 className="mt-2 text-lg font-bold text-[#30231E]">
                    {product.name}
                  </h2>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-[#75665D]">
                    {product.description}
                  </p>

                  <div className="mt-5 border-t border-[#E5D7C4] pt-4">
                    <p className="text-lg font-bold text-[#30231E]">
                      ₦{product.price.toLocaleString("en-NG")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-[#75665D]">
            No products are available in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
