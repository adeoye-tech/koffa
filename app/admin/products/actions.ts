
"use server";

import { prisma } from "@/lib/prisma";
import cloudinary from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { randomUUID } from "node:crypto";

async function uploadProductImage(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());

  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "koffa/products",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            reject(error);
            return;
          }

          if (!result) {
            reject(new Error("Image upload failed."));
            return;
          }

          resolve(result.secure_url);
        }
      )
      .end(buffer);
  });
}

function validateImageUrl(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error();
    }

    return trimmed;
  } catch {
    throw new Error("Please enter a valid image URL.");
  }
}

// CREATE PRODUCT
export async function createProduct(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const categoryId = String(formData.get("categoryId") || "");
  const price = String(formData.get("price") || "");
  const description = String(formData.get("description") || "").trim();

  const imageFile = formData.get("image");
  const imageUrlInput = validateImageUrl(
    String(formData.get("imageUrl") || "")
  );

  if (!name || !categoryId || !price) {
    throw new Error("Please complete all required fields.");
  }

  if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
    throw new Error("Please enter a valid price.");
  }

  const category = await prisma.category.findFirst({
    where: {
      id: categoryId,
      isActive: true,
    },
  });

  if (!category) {
    throw new Error("Please select a valid category.");
  }

  let image: string | null = imageUrlInput;

  if (imageFile instanceof File && imageFile.size > 0) {
    if (!imageFile.type.startsWith("image/")) {
      throw new Error("Please upload a valid image.");
    }

    if (imageFile.size > 5 * 1024 * 1024) {
      throw new Error("Image must not exceed 5MB.");
    }

    image = await uploadProductImage(imageFile);
  }

  const slug = `${name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}-${randomUUID().slice(0, 8)}`;

  await prisma.product.create({
    data: {
      name,
      slug,
      price,
      description: description || null,
      categoryId,
      image,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");

  redirect("/admin/products?success=1");
}

// DELETE PRODUCT
export async function deleteProduct(formData: FormData) {
  const id = String(formData.get("id") || "");

  if (!id) {
    throw new Error("Product ID is required.");
  }

  await prisma.product.delete({
    where: { id },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

// UPDATE PRODUCT
export async function updateProduct(formData: FormData) {
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const categoryId = String(formData.get("categoryId") || "");
  const price = String(formData.get("price") || "");
  const description = String(formData.get("description") || "").trim();

  const imageFile = formData.get("image");
  const imageUrlInput = validateImageUrl(
    String(formData.get("imageUrl") || "")
  );

  if (!id || !name || !categoryId || !price) {
    throw new Error("Please complete all required fields.");
  }

  if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
    throw new Error("Please enter a valid price.");
  }

  const category = await prisma.category.findFirst({
    where: {
      id: categoryId,
      isActive: true,
    },
  });

  if (!category) {
    throw new Error("Please select a valid category.");
  }

  const existingProduct = await prisma.product.findUnique({
    where: { id },
  });

  if (!existingProduct) {
    throw new Error("Product not found.");
  }

  let image = existingProduct.image;

  if (imageUrlInput) {
    image = imageUrlInput;
  }

  if (imageFile instanceof File && imageFile.size > 0) {
    if (!imageFile.type.startsWith("image/")) {
      throw new Error("Please upload a valid image.");
    }
    

    if (imageFile.size > 5 * 1024 * 1024) {
      throw new Error("Image must not exceed 5MB.");
    }

    image = await uploadProductImage(imageFile);
  }


  await prisma.product.update({
    where: { id },
    data: {
      name,
      categoryId,
      price,
      description: description || null,
      image,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
}
