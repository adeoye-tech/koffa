
import Link from "next/link";

export default function Navbar() {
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
          <Link href="/" className="text-sm hover:text-[#B98A61]">
            Home
          </Link>
          <Link href="/shop" className="text-sm hover:text-[#B98A61]">
            Shop
          </Link>
          <Link href="/about" className="text-sm hover:text-[#B98A61]">
            Our Story
          </Link>
          <Link href="/contact" className="text-sm hover:text-[#B98A61]">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/account"
            className="hidden text-sm hover:text-[#B98A61] sm:block"
          >
            Account
          </Link>

          <Link
            href="/cart"
            className="rounded-full border border-[#30231E] px-5 py-2 text-sm transition hover:bg-[#30231E] hover:text-white"
          >
            Bag (0)
          </Link>
        </div>
      </nav>
    </header>
  );
}
