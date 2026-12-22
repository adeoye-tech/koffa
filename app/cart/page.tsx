
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string | null;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    function loadCart() {
      try {
        const savedCart = localStorage.getItem("koffa-cart");
        setCart(savedCart ? JSON.parse(savedCart) : []);
      } catch (error) {
        console.error("Unable to load cart:", error);
        setCart([]);
      }

      setLoaded(true);
    }

    loadCart();

    window.addEventListener("koffa-cart-updated", loadCart);

    return () => {
      window.removeEventListener("koffa-cart-updated", loadCart);
    };
  }, []);

  function updateCart(updatedCart: CartItem[]) {
    setCart(updatedCart);
    localStorage.setItem("koffa-cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("koffa-cart-updated"));
  }

  function changeQuantity(productId: string, amount: number) {
    const updatedCart = cart.map((item) =>
      item.productId === productId
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    );

    updateCart(updatedCart);
  }

  function removeItem(productId: string) {
    const updatedCart = cart.filter(
      (item) => item.productId !== productId
    );

    updateCart(updatedCart);
  }

  function clearCart() {
    updateCart([]);
  }

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#F5EFE5]">
        <Navbar />
        <p className="py-20 text-center text-[#75665D]">
          Loading your bag...
        </p>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5EFE5]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
            Your KOFFA Order
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#30231E] md:text-5xl">
            Your Shopping Bag<span className="text-[#B98A61]">.</span>
          </h1>

          <p className="mt-3 text-[#75665D]">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your bag
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-20 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-[#30231E]">
              Your bag is empty
            </h2>

            <p className="mt-3 text-[#75665D]">
              You haven't added anything to your bag yet.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-block rounded-full bg-[#30231E] px-8 py-3 font-semibold text-white transition hover:bg-[#B98A61]"
            >
              Explore Our Shop
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="space-y-5 lg:col-span-2">
              {cart.map((item) => (
                <article
                  key={item.productId}
                  className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm sm:flex-row"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-36 w-full rounded-xl object-cover sm:w-36"
                    />
                  ) : (
                    <div className="flex h-36 w-full items-center justify-center rounded-xl bg-[#E5D7C4] text-sm text-[#75665D] sm:w-36">
                      No image
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-[#30231E]">
                        {item.name}
                      </h2>

                      <p className="mt-2 font-semibold text-[#B98A61]">
                        ₦{item.price.toLocaleString("en-NG")}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            changeQuantity(item.productId, -1)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D0BDA5]"
                        >
                          -
                        </button>

                        <span className="font-semibold text-[#30231E]">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            changeQuantity(item.productId, 1)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D0BDA5]"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-sm font-medium text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <p className="font-bold text-[#30231E] sm:text-right">
                    ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                  </p>
                </article>
              ))}

              <button
                onClick={clearCart}
                className="text-sm font-medium text-red-600 hover:underline"
              >
                Clear shopping bag
              </button>
            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-[#30231E]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm text-[#75665D]">
                <span>Subtotal</span>
                <span>₦{subtotal.toLocaleString("en-NG")}</span>
              </div>

              <div className="mt-4 flex justify-between border-t border-[#E5D7C4] pt-5">
                <span className="font-bold text-[#30231E]">Total</span>

                <span className="text-xl font-bold text-[#B98A61]">
                  ₦{subtotal.toLocaleString("en-NG")}
                </span>
              </div>

              <p className="mt-4 text-xs text-[#75665D]">
                Delivery fees, if applicable, will be calculated at checkout.
              </p>

              <Link
                href="/checkout"
                className="mt-8 block rounded-full bg-[#30231E] px-6 py-4 text-center font-semibold text-white transition hover:bg-[#B98A61]"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/shop"
                className="mt-4 block text-center text-sm text-[#75665D] hover:text-[#B98A61]"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
