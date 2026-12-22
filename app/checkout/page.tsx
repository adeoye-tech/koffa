
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { createOrder } from "./actions";

type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string | null;
  quantity: number;
};

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState("delivery");
  const [paymentMethod, setPaymentMethod] = useState("paystack");
  const [reviewing, setReviewing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("koffa-cart");
      setCart(savedCart ? JSON.parse(savedCart) : []);
    } catch (error) {
      console.error("Unable to load cart:", error);
      setCart([]);
    }
  }, []);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  }

  function handleReview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");
    setReviewing(true);
  }

  async function handlePlaceOrder() {
    setSubmitting(true);
    setErrorMessage("");

    try {
      const result = await createOrder({
        fullName: customer.fullName,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
        deliveryMethod,
        paymentMethod,
        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      });

      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }

      // Clear the cart only after the order is saved successfully.
      localStorage.removeItem("koffa-cart");
      window.dispatchEvent(new Event("koffa-cart-updated"));

      setOrderNumber(result.orderNumber ?? "");
      setCart([]);
    } catch (error) {
      console.error("Checkout error:", error);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Successful order screen
  if (orderNumber) {
    return (
      <main className="min-h-screen bg-[#F5EFE5]">
        <Navbar />

        <section className="mx-auto max-w-2xl px-6 py-24 text-center">
          <div className="rounded-2xl bg-white p-10 shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E5D7C4] text-4xl text-[#30231E]">
              ✓
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
              Thank You
            </p>

            <h1 className="mt-3 text-3xl font-bold text-[#30231E]">
              Order Placed Successfully!
            </h1>

            <p className="mt-4 text-[#75665D]">
              Your order has been saved. Please keep your order number for
              future reference.
            </p>

            <div className="mt-8 rounded-xl bg-[#F5EFE5] p-5">
              <p className="text-sm text-[#75665D]">Your Order Number</p>
              <p className="mt-2 text-2xl font-bold tracking-wider text-[#30231E]">
                {orderNumber}
              </p>
            </div>

            <p className="mt-6 text-sm text-[#75665D]">
              Payment status: Unpaid. Payment confirmation will be handled
              separately.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-block rounded-full bg-[#30231E] px-8 py-3 font-semibold text-white transition hover:bg-[#B98A61]"
            >
              Continue Shopping
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#F5EFE5]">
        <Navbar />

        <section className="px-6 py-24 text-center">
          <h1 className="text-3xl font-bold text-[#30231E]">
            Your bag is empty
          </h1>

          <p className="mt-4 text-[#75665D]">
            Add some delicious KOFFA products before checking out.
          </p>

          <Link
            href="/shop"
            className="mt-8 inline-block rounded-full bg-[#30231E] px-8 py-3 text-white transition hover:bg-[#B98A61]"
          >
            Explore Shop
          </Link>
        </section>

        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5EFE5]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#B98A61]">
            Almost There
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#30231E] md:text-5xl">
            Checkout<span className="text-[#B98A61]">.</span>
          </h1>

          <p className="mt-4 text-[#75665D]">
            Complete your details to place your KOFFA order.
          </p>
        </div>

        {reviewing ? (
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#30231E]">
              Review Your Details
            </h2>

            <div className="mt-6 space-y-3 text-sm text-[#75665D]">
              <p><strong>Name:</strong> {customer.fullName}</p>
              <p><strong>Email:</strong> {customer.email}</p>
              <p><strong>Phone:</strong> {customer.phone}</p>
              <p><strong>Address:</strong> {customer.address || "Pickup selected"}</p>
              <p><strong>City:</strong> {customer.city || "Not applicable"}</p>
              <p><strong>Fulfilment:</strong> {deliveryMethod}</p>
              <p>
                <strong>Payment:</strong>{" "}
                {paymentMethod === "paystack"
                  ? "Paystack"
                  : "Pay on delivery / pickup"}
              </p>
            </div>

            <div className="mt-8 border-t border-[#E5D7C4] pt-5">
              <h3 className="font-bold text-[#30231E]">Your Order</h3>

              {cart.map((item) => (
                <div
                  key={item.productId}
                  className="mt-3 flex justify-between gap-4 text-sm"
                >
                  <span className="text-[#75665D]">
                    {item.name} × {item.quantity}
                  </span>

                  <span className="font-semibold text-[#30231E]">
                    ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                  </span>
                </div>
              ))}

              <div className="mt-5 flex justify-between border-t border-[#E5D7C4] pt-4">
                <span className="font-bold text-[#30231E]">
                  Subtotal
                </span>

                <span className="text-xl font-bold text-[#B98A61]">
                  ₦{subtotal.toLocaleString("en-NG")}
                </span>
              </div>
            </div>

            {errorMessage && (
              <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {errorMessage}
              </p>
            )}

            <p className="mt-5 rounded-xl bg-[#F5EFE5] p-4 text-sm text-[#75665D]">
              Your order will be saved with an unpaid status. Online payment
              will be connected separately.
            </p>

            <button
              onClick={handlePlaceOrder}
              disabled={submitting}
              className="mt-6 w-full rounded-full bg-[#30231E] px-6 py-4 font-semibold text-white transition hover:bg-[#B98A61] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Placing Your Order..." : "Place Order"}
            </button>

            <button
              onClick={() => {
                setReviewing(false);
                setErrorMessage("");
              }}
              disabled={submitting}
              className="mt-4 w-full rounded-full border border-[#30231E] px-6 py-3 font-semibold text-[#30231E] transition hover:bg-[#E5D7C4] disabled:opacity-60"
            >
              Edit Details
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleReview}
            className="grid gap-10 lg:grid-cols-3"
          >
            <div className="space-y-8 lg:col-span-2">
              {/* Customer Information */}
              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-[#30231E]">
                  1. Customer Information
                </h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <input
                    required
                    name="fullName"
                    value={customer.fullName}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="rounded-xl border border-[#E5D7C4] px-4 py-4 outline-none focus:border-[#B98A61]"
                  />

                  <input
                    required
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className="rounded-xl border border-[#E5D7C4] px-4 py-4 outline-none focus:border-[#B98A61]"
                  />

                  <input
                    required
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="rounded-xl border border-[#E5D7C4] px-4 py-4 outline-none focus:border-[#B98A61]"
                  />
                </div>
              </div>

              {/* Delivery Information */}
              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-[#30231E]">
                  2. Delivery Information
                </h2>

                <div className="mt-6 space-y-4">
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E5D7C4] p-4">
                    <input
                      type="radio"
                      name="delivery"
                      value="delivery"
                      checked={deliveryMethod === "delivery"}
                      onChange={(e) => setDeliveryMethod(e.target.value)}
                    />
                    <span className="font-medium text-[#30231E]">
                      Home Delivery
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E5D7C4] p-4">
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      checked={deliveryMethod === "pickup"}
                      onChange={(e) => setDeliveryMethod(e.target.value)}
                    />
                    <span className="font-medium text-[#30231E]">
                      Store Pickup
                    </span>
                  </label>
                </div>

                {deliveryMethod === "delivery" && (
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <input
                      required
                      name="address"
                      value={customer.address}
                      onChange={handleChange}
                      placeholder="Delivery Address"
                      className="rounded-xl border border-[#E5D7C4] px-4 py-4 outline-none focus:border-[#B98A61] sm:col-span-2"
                    />

                    <input
                      required
                      name="city"
                      value={customer.city}
                      onChange={handleChange}
                      placeholder="City"
                      className="rounded-xl border border-[#E5D7C4] px-4 py-4 outline-none focus:border-[#B98A61]"
                    />
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-[#30231E]">
                  3. Payment Method
                </h2>

                <div className="mt-6 space-y-4">
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E5D7C4] p-4">
                    <input
                      type="radio"
                      name="payment"
                      value="paystack"
                      checked={paymentMethod === "paystack"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="font-medium text-[#30231E]">
                      Pay Online (Paystack)
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E5D7C4] p-4">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={paymentMethod === "cash"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="font-medium text-[#30231E]">
                      Pay on Delivery / Pickup
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-[#30231E]">
                Order Summary
              </h2>

              <p className="mt-2 text-sm text-[#75665D]">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </p>

              <div className="mt-6 space-y-5">
                {cart.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center gap-4"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="h-16 w-16 rounded-xl bg-[#E5D7C4]" />
                    )}

                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#30231E]">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-[#75665D]">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-[#30231E]">
                      ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-[#E5D7C4] pt-5">
                <div className="flex justify-between text-sm text-[#75665D]">
                  <span>Subtotal</span>
                  <span>₦{subtotal.toLocaleString("en-NG")}</span>
                </div>

                <div className="mt-4 flex justify-between">
                  <span className="font-bold text-[#30231E]">
                    Total
                  </span>

                  <span className="text-xl font-bold text-[#B98A61]">
                    ₦{subtotal.toLocaleString("en-NG")}
                  </span>
                </div>

                <p className="mt-4 text-xs text-[#75665D]">
                  Delivery charges will be confirmed before payment.
                </p>
              </div>

              <button
                type="submit"
                className="mt-8 w-full rounded-full bg-[#30231E] px-6 py-4 font-semibold text-white transition hover:bg-[#B98A61]"
              >
                Review Order
              </button>

              <Link
                href="/cart"
                className="mt-4 block text-center text-sm text-[#75665D] hover:text-[#B98A61]"
              >
                Return to Bag
              </Link>
            </aside>
          </form>
        )}
      </section>

      <Footer />
    </main>
  );
}
