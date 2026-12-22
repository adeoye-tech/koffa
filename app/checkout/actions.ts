
"use server";

import { Prisma } from "@prisma/client";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";

type CreateOrderInput = {
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  deliveryMethod: string;
  paymentMethod: string;
  items: {
    productId: string;
    quantity: number;
  }[];
};

export async function createOrder(input: CreateOrderInput) {
  try {
    // Validate customer details
    if (
      !input.fullName?.trim() ||
      !input.email?.trim() ||
      !input.phone?.trim()
    ) {
      return {
        success: false,
        message: "Please provide your name, email and phone number.",
      };
    }

    const email = input.email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return {
        success: false,
        message: "Please enter a valid email address.",
      };
    }

    // Validate delivery information
    if (!["delivery", "pickup"].includes(input.deliveryMethod)) {
      return {
        success: false,
        message: "Please select a valid delivery method.",
      };
    }

    if (
      input.deliveryMethod === "delivery" &&
      (!input.address?.trim() || !input.city?.trim())
    ) {
      return {
        success: false,
        message: "Please provide your delivery address and city.",
      };
    }

    // Validate payment method
    if (!["paystack", "cash"].includes(input.paymentMethod)) {
      return {
        success: false,
        message: "Please select a valid payment method.",
      };
    }

    // Validate cart
    if (!Array.isArray(input.items) || input.items.length === 0) {
      return {
        success: false,
        message: "Your cart is empty.",
      };
    }

    for (const item of input.items) {
      if (
        !item.productId ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 100
      ) {
        return {
          success: false,
          message: "Your cart contains an invalid item.",
        };
      }
    }

    // Combine duplicate product IDs
    const quantities = new Map<string, number>();

    for (const item of input.items) {
      const current = quantities.get(item.productId) ?? 0;
      quantities.set(item.productId, current + item.quantity);
    }

    for (const quantity of quantities.values()) {
      if (quantity > 100) {
        return {
          success: false,
          message: "The quantity for a product is too high.",
        };
      }
    }

    const productIds = Array.from(quantities.keys());

    // Create and save the order using current database prices
    const order = await prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: {
          id: { in: productIds },
          isAvailable: true,
        },
      });

      if (products.length !== productIds.length) {
        throw new Error("One or more products are unavailable.");
      }

      const orderItems = products.map((product) => {
        const quantity = quantities.get(product.id)!;

        return {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity,
        };
      });

      const subtotal = orderItems.reduce(
        (total, item) =>
          total.add(item.price.mul(item.quantity)),
        new Prisma.Decimal(0)
      );

      const deliveryFee = new Prisma.Decimal(0);
      const total = subtotal.add(deliveryFee);

      return tx.order.create({
        data: {
          orderNumber: `KOFF-${randomUUID().slice(0, 8).toUpperCase()}`,

          fullName: input.fullName.trim(),
          email,
          phone: input.phone.trim(),

          address:
            input.deliveryMethod === "delivery"
              ? input.address?.trim()
              : null,

          city:
            input.deliveryMethod === "delivery"
              ? input.city?.trim()
              : null,

          deliveryMethod: input.deliveryMethod,
          paymentMethod: input.paymentMethod,

          subtotal,
          deliveryFee,
          total,

          status: "PENDING",
          paymentStatus: "UNPAID",

          items: {
            create: orderItems,
          },
        },
        select: {
          orderNumber: true,
          total: true,
        },
      });
    });

    return {
      success: true,
      message: "Your order has been placed successfully!",
      orderNumber: order.orderNumber,
      total: order.total.toString(),
    };
  } catch (error) {
    console.error("Order creation failed:", error);

    return {
      success: false,
      message:
        error instanceof Error &&
        error.message === "One or more products are unavailable."
          ? error.message
          : "We could not place your order. Please try again.",
    };
  }
}
