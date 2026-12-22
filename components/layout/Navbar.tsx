
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function updateCartCount() {
      try {
        const savedCart = localStorage.getItem("koffa-cart");
        const cart = savedCart ? JSON.parse(savedCart) : [];

        const count = cart.reduce(
          (total: number, item: { quantity: number }) =>
            total + item.quantity,
          0
        );

        setCartCount(count);
      } catch (error) {
        console.error("Unable to update cart count:", error);
        setCartCount(0);
      }
    }

    updateCartCount();

    window.addEventListener("koffa-cart-updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("koffa-cart-updated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5D7C4] bg-[#F5EFE5]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-3xl font-bold tracking-wider text-[#30231E]"
        >
          KOFFA<span className="text-[#B98A61]">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm transition hover:text-[#B98A61]">
            Home
          </Link>

          <Link href="/menu" className="text-sm transition hover:text-[#B98A61]">
            Menu
          </Link>

          <Link href="/shop" className="text-sm transition hover:text-[#B98A61]">
            Shop
          </Link>

          <Link href="/about" className="text-sm transition hover:text-[#B98A61]">
            About
          </Link>

          <Link href="/contact" className="text-sm transition hover:text-[#B98A61]">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/account"
            className="hidden text-sm transition hover:text-[#B98A61] sm:block"
          >
            Account
          </Link>

          <Link
            href="/cart"
            className="rounded-full border border-[#30231E] px-5 py-2 text-sm transition hover:bg-[#30231E] hover:text-white"
          >
            Bag ({cartCount})
          </Link>
        </div>
      </nav>
    </header>
  );
}
