export const instant = false;
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ShopMenu from "@/components/products/ShopMenu";
import { prisma } from "@/lib/prisma";

export default async function ShopPage() {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
  });

  const products = await prisma.product.findMany({
    where: { isAvailable: true },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  const shopProducts = products.map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description,
    price: Number(product.price),
    image: product.image,
    category: product.category.name,
    categorySlug: product.category.slug,
  }));

  const shopCategories = categories.map((category) => ({
    name: category.name,
    slug: category.slug,
  }));

  return (
    <main>
      <Navbar />
      <ShopMenu
        categories={shopCategories}
        products={shopProducts}
      />
      <Footer />
    </main>
  );
}
