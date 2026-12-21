
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "./actions";
import { prisma } from "@/lib/prisma";

export default async function AdminProductsPage() {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
  });

  const products = await prisma.product.findMany({
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-[#F5EFE5] p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-[#30231E]">
          KOFFA Admin Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Add and manage your café products.
        </p>

        {/* Add Product Form */}
        <form
          action={createProduct}
          encType="multipart/form-data"
          className="mt-8 space-y-5 rounded-xl bg-white p-6 shadow"
        >
          <div>
            <label className="mb-2 block font-medium">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Cappuccino"
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Category
            </label>
            <select
              name="categoryId"
              className="w-full rounded-lg border p-3"
              required
            >
              <option value="">Select category</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Price (₦)
            </label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              min="0"
              step="0.01"
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Product Description
            </label>
            <textarea
              name="description"
              placeholder="Describe your product"
              className="w-full rounded-lg border p-3"
              rows={4}
            />
          </div>

          {/* Online Product Image URL */}
          <div>
            <label className="mb-2 block font-medium">
              Product Image URL
            </label>

            <input
              type="url"
              name="imageUrl"
              placeholder="Paste an online image URL"
              className="w-full rounded-lg border p-3"
            />

            <p className="mt-1 text-sm text-gray-500">
              Paste a direct link to your product image.
            </p>

            <p className="my-3 text-center text-sm text-gray-500">
              OR upload an image
            </p>

            <input
              type="file"
              name="image"
              accept="image/*"
              className="w-full rounded-lg border p-3"
            />

            <p className="mt-1 text-sm text-gray-500">
              Image upload maximum size: 5MB.
            </p>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#30231E] p-3 font-semibold text-white hover:bg-[#B98A61]"
          >
            Save Product
          </button>
        </form>

        {/* All Products */}
        <div className="mt-10 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-5 text-2xl font-bold text-[#30231E]">
            All Products ({products.length})
          </h2>

          {products.length === 0 ? (
            <p className="text-gray-500">
              No products added yet.
            </p>
          ) : (
            <div className="space-y-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-4 border-b pb-6"
                >
                  {/* Product Details and Image */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-20 w-20 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#E5D7C4] text-xs text-[#30231E]">
                          No image
                        </div>
                      )}

                      <div>
                        <h3 className="font-semibold text-[#30231E]">
                          {product.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          {product.category.name}
                        </p>
                      </div>
                    </div>

                    <div className="font-semibold text-[#B98A61]">
                      ₦{Number(product.price).toLocaleString("en-NG")}
                    </div>
                  </div>

                  {/* Edit Product */}
                  <details>
                    <summary className="w-fit cursor-pointer rounded-lg bg-[#E5D7C4] px-4 py-2 text-sm font-semibold text-[#30231E]">
                      Edit Product
                    </summary>

                    <form
                      action={updateProduct}
                      encType="multipart/form-data"
                      className="mt-4 space-y-3"
                    >
                      <input
                        type="hidden"
                        name="id"
                        value={product.id}
                      />

                      <input
                        name="name"
                        defaultValue={product.name}
                        required
                        className="w-full rounded-lg border p-3"
                        placeholder="Product name"
                      />

                      <select
                        name="categoryId"
                        defaultValue={product.categoryId}
                        required
                        className="w-full rounded-lg border p-3"
                      >
                        {categories.map((category) => (
                          <option
                            key={category.id}
                            value={category.id}
                          >
                            {category.name}
                          </option>
                        ))}
                      </select>

                      <input
                        name="price"
                        type="number"
                        min="0"
                        step="0.01"
                        defaultValue={Number(product.price)}
                        required
                        className="w-full rounded-lg border p-3"
                      />

                      <textarea
                        name="description"
                        defaultValue={product.description || ""}
                        className="w-full rounded-lg border p-3"
                        rows={3}
                        placeholder="Product description"
                      />

                      {/* Edit Product Image */}
                      <div>
                        <label className="mb-2 block font-medium">
                          Product Image URL
                        </label>

                        <input
                          type="url"
                          name="imageUrl"
                          defaultValue={product.image || ""}
                          placeholder="Paste a new online image URL"
                          className="w-full rounded-lg border p-3"
                        />

                        <p className="my-3 text-center text-sm text-gray-500">
                          OR upload a new image
                        </p>

                        <input
                          type="file"
                          name="image"
                          accept="image/*"
                          className="w-full rounded-lg border p-3"
                        />

                        <p className="mt-1 text-sm text-gray-500">
                          Leave both fields empty to keep the current image.
                        </p>
                      </div>

                      <button
                        type="submit"
                        className="rounded-lg bg-[#30231E] px-5 py-2 text-white hover:bg-[#B98A61]"
                      >
                        Save Changes
                      </button>
                    </form>
                  </details>

                  {/* Delete Product */}
                  <form action={deleteProduct}>
                    <input
                      type="hidden"
                      name="id"
                      value={product.id}
                    />

                    <button
                      type="submit"
                      className="rounded-lg bg-red-100 px-4 py-2 text-sm text-red-600 hover:bg-red-200"
                    >
                      Delete Product
                    </button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
