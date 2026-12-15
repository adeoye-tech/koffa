
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/layout/HeroSection";
import FeaturedProducts from "@/components/products/FeaturedProducts";
import ShopCategories from "@/components/categories/ShopCategories";
import BrandStory from "@/components/layout/BrandStory";
import Newsletter from "@/components/layout/Newsletter";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5EFE5]">
      <Navbar />
      <HeroSection />
      <FeaturedProducts />
      <ShopCategories />
      <BrandStory />
      <Newsletter />
      <Footer />
    </main>
  );
}
