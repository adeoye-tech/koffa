
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#30231E] px-6 pb-8 pt-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

        <div>
          <Link href="/" className="text-3xl font-bold tracking-wider">
            KOFFA<span className="text-[#B98A61]">.</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-[#E5D7C4]">
            Coffee, made meaningful. Discover delicious drinks,
            freshly prepared coffee and treats made for your moments.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Explore</h3>

          <ul className="space-y-3 text-sm text-[#E5D7C4]">
            <li><Link href="/" className="hover:text-[#B98A61]">Home</Link></li>
            <li><Link href="/shop" className="hover:text-[#B98A61]">Our Menu</Link></li>
            <li><Link href="/about" className="hover:text-[#B98A61]">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-[#B98A61]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Customer Care</h3>

          <ul className="space-y-3 text-sm text-[#E5D7C4]">
            <li><Link href="/account" className="hover:text-[#B98A61]">My Account</Link></li>
            <li><Link href="/cart" className="hover:text-[#B98A61]">Shopping Bag</Link></li>
            <li><Link href="/orders" className="hover:text-[#B98A61]">My Orders</Link></li>
            <li><Link href="/faq" className="hover:text-[#B98A61]">FAQs</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Get in touch</h3>

          <div className="space-y-3 text-sm text-[#E5D7C4]">
            <p>Email: hello@koffa.com</p>
            <p>Instagram: @koffa</p>
            <p>Facebook: KOFFA</p>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 pt-8 text-center text-xs text-[#BBAA9A] sm:flex-row">
        <p>© {new Date().getFullYear()} KOFFA. All rights reserved.</p>
        <p>Coffee, made meaningful.</p>
      </div>
    </footer>
  );
}
