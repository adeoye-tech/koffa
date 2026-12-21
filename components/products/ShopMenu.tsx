
"use client";

import { useEffect, useState } from "react";

type Category = {
  name: string;
  slug: string;
};

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  category: string;
  categorySlug: string;
};

type ShopMenuProps = {
  categories: Category[];
  products: Product[];
};

export default function ShopMenu({
  categories,
  products,
}: ShopMenuProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("category");

    if (slug && categories.some((category) => category.slug === slug)) {
      setActiveCategory(slug);
    }
  }, [categories]);

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter(
          (product) => product.categorySlug === activeCategory
        );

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
          <button
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-5 py-3 text-sm font-medium ${
              activeCategory === "all"
                ? "bg-[#30231E] text-white"
                : "border border-[#D0BDA5] text-[#30231E] hover:bg-[#E5D7C4]"
            }`}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category.slug}
              onClick={() => setActiveCategory(category.slug)}
              className={`rounded-full px-5 py-3 text-sm font-medium ${
                activeCategory === category.slug
                  ? "bg-[#30231E] text-white"
                  : "border border-[#D0BDA5] text-[#30231E] hover:bg-[#E5D7C4]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <p className="mb-6 text-sm text-[#75665D]">
          Showing {filteredProducts.length} products
        </p>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-64 overflow-hidden bg-[#E5D7C4]">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#75665D]">
                      Image coming soon
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#B98A61]">
                    {product.category}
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
