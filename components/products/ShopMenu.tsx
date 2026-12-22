
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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

type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string | null;
  quantity: number;
};

type ShopMenuProps = {
  categories: Category[];
  products: Product[];
};

export default function ShopMenu({
  categories,
  products,
}: ShopMenuProps) {
  const router = useRouter();

  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedProduct, setAddedProduct] = useState("");

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("category");

    if (slug && categories.some((category) => category.slug === slug)) {
      setActiveCategory(slug);
    }
  }, [categories]);

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        activeCategory === "all" ||
        product.categorySlug === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sort === "low-high") return a.price - b.price;
      if (sort === "high-low") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  function addToBag(product: Product) {
    const quantity = quantities[product.id] || 1;

    try {
      const savedCart = localStorage.getItem("koffa-cart");
      const cart: CartItem[] = savedCart ? JSON.parse(savedCart) : [];

      const existingItem = cart.find(
        (item) => item.productId === product.id
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
        });
      }

      // Save the updated cart
      localStorage.setItem("koffa-cart", JSON.stringify(cart));

      // Update the Navbar bag count
      window.dispatchEvent(new Event("koffa-cart-updated"));

      setAddedProduct(product.id);

      // Take the customer directly to Checkout
      router.push("/checkout");
    } catch (error) {
      console.error("Unable to update cart:", error);
      alert("Unable to add this product to your bag. Please try again.");
    }
  }

  return (
    <section className="min-h-screen bg-[#F5EFE5] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
            KOFFA Online Store
          </p>

          <h1 className="text-4xl font-bold text-[#30231E] md:text-6xl">
            Shop Our Collection
            <span className="text-[#B98A61]">.</span>
          </h1>

          <p className="mt-4 text-[#75665D]">
            Find your favourites, add them to your bag and enjoy.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mb-8 max-w-2xl">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search coffee, smoothies, cakes..."
            className="w-full rounded-full border border-[#D0BDA5] bg-white px-6 py-4 text-sm text-[#30231E] outline-none transition focus:border-[#B98A61] focus:ring-2 focus:ring-[#B98A61]/20"
          />
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-5 py-3 text-sm font-medium transition ${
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
              className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                activeCategory === category.slug
                  ? "bg-[#30231E] text-white"
                  : "border border-[#D0BDA5] text-[#30231E] hover:bg-[#E5D7C4]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Sorting and Product Count */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#75665D]">
            Showing <strong>{filteredProducts.length}</strong> products
          </p>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-[#D0BDA5] bg-white px-5 py-3 text-sm text-[#30231E] outline-none"
          >
            <option value="default">Sort: Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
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

                  <p className="mt-4 text-lg font-bold text-[#30231E]">
                    ₦{product.price.toLocaleString("en-NG")}
                  </p>

                  {/* Quantity */}
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm text-[#75665D]">
                      Quantity
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          setQuantities((previous) => ({
                            ...previous,
                            [product.id]: Math.max(
                              1,
                              (previous[product.id] || 1) - 1
                            ),
                          }))
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D0BDA5] text-[#30231E]"
                        aria-label={`Decrease ${product.name} quantity`}
                      >
                        -
                      </button>

                      <span className="min-w-4 text-center text-sm font-semibold text-[#30231E]">
                        {quantities[product.id] || 1}
                      </span>

                      <button
                        onClick={() =>
                          setQuantities((previous) => ({
                            ...previous,
                            [product.id]: (previous[product.id] || 1) + 1,
                          }))
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D0BDA5] text-[#30231E]"
                        aria-label={`Increase ${product.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Add to Bag */}
                  <button
                    onClick={() => addToBag(product)}
                    className="mt-5 w-full rounded-full bg-[#30231E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B98A61]"
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-[#75665D]">
            No products found. Try another search or category.
          </p>
        )}
      </div>
    </section>
  );
}
