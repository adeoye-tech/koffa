
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function MenuPage() {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    include: {
      products: {
        where: { isAvailable: true },
        orderBy: { name: "asc" },
      },
    },
  });

  return (
    <main className="min-h-screen bg-[#F5EFE5]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
            Discover KOFFA
          </p>

          <h1 className="text-4xl font-bold text-[#30231E] md:text-5xl">
            Our Menu
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[#7C8060]">
            Explore our selection of freshly prepared coffee, refreshing
            drinks, delicious pastries and tasty bites.
          </p>
        </div>

        {categories.map((category) => (
          <section key={category.id} className="mb-14">
            <div className="mb-6 border-b border-[#E5D7C4] pb-3">
              <h2 className="text-2xl font-bold text-[#30231E]">
                {category.name}
              </h2>
            </div>

            {category.products.length === 0 ? (
              <p className="text-sm text-[#7C8060]">
                New items coming soon.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.products.map((product) => (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-2xl border border-[#E5D7C4] bg-white shadow-sm"
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-56 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-56 items-center justify-center bg-[#E5D7C4] text-sm text-[#7C8060]">
                        Image coming soon
                      </div>
                    )}

                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-[#30231E]">
                        {product.name}
                      </h3>

                      <p className="mt-2 min-h-10 text-sm text-[#7C8060]">
                        {product.description}
                      </p>

                      <p className="mt-4 font-bold text-[#B98A61]">
                        ₦{Number(product.price).toLocaleString("en-NG")}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        ))}
      </section>

      <Footer />
    </main>
  );
}
