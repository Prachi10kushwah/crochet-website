import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "../context/StoreContext";
import ImageWithFallback from "../components/ImageWithFallback";

const CartPage = () => {
  const { cart, updateCartQty, removeFromCart, placeOrder, user } = useStore();
  const [shippingForm, setShippingForm] = useState({
    fullName: user?.name || "",
    address: "",
    city: "",
    pincode: "",
    phone: "",
  });
  const [placedOrder, setPlacedOrder] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;
  const total = subtotal + shipping;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = placeOrder(shippingForm);
    setPlacedOrder(order);
  };

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <CheckCircle2 size={56} className="mx-auto text-[#11231e]" />
        <h1 className="mt-4 font-serif text-4xl font-bold text-[#11231e]">
          Thank You for Your Order!
        </h1>
        <p className="mt-2 text-sm text-[#5C6B66]">
          Order <span className="font-semibold">{placedOrder.id}</span> has been
          confirmed for ₹{placedOrder.total}.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/account?tab=orders"
            className="rounded-full bg-[#11231e] px-6 py-3 text-sm font-medium text-[#FDECE2]"
          >
            View My Orders
          </Link>
          <Link
            to="/shop"
            className="rounded-full border border-[#11231e] px-6 py-3 text-sm font-medium text-[#11231e]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDECE2] py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <h1 className="font-serif text-4xl font-bold text-[#11231e] sm:text-5xl">
          Your Bag & Checkout
        </h1>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-14 text-center">
            <p className="font-serif text-2xl font-semibold text-[#11231e]">
              Your shopping bag is currently empty
            </p>
            <Link
              to="/shop"
              className="mt-5 inline-block rounded-full bg-[#11231e] px-7 py-3 text-sm font-medium text-[#FDECE2]"
            >
              Explore Crochet Shop
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-7">
              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex items-center gap-4 rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-4"
                >
                  <ImageWithFallback
                    src={item.images?.[0]}
                    alt={item.name}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/product/${item.id}`}
                      className="font-serif text-xl font-semibold text-[#11231e] hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#5C6B66]">
                      Color: {item.selectedColor} • ₹{item.price} each
                    </p>
                    {item.customNote && (
                      <p className="mt-0.5 text-xs text-[#6F4E37]">
                        Custom note: {item.customNote}
                      </p>
                    )}

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        onClick={() => updateCartQty(item.cartKey, item.qty - 1)}
                        className="rounded-full border border-[#E8CFC0] bg-white p-1.5"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="text-sm font-semibold">{item.qty}</span>
                      <button
                        onClick={() => updateCartQty(item.cartKey, item.qty + 1)}
                        className="rounded-full border border-[#E8CFC0] bg-white p-1.5"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-semibold text-[#11231e]">
                      ₹{item.price * item.qty}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.cartKey)}
                      className="mt-2 rounded-full p-2 text-[#5C6B66] hover:bg-[#F5DFD2] hover:text-[#11231e]"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary & Checkout Form */}
            <form
              onSubmit={handleCheckout}
              className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-5"
            >
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                Order Summary
              </h2>

              <div className="mt-4 space-y-2 border-b border-[#E8CFC0] pb-4 text-sm">
                <div className="flex justify-between text-[#5C6B66]">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#5C6B66]">
                  <span>Shipping Charges</span>
                  <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between pt-2 text-lg font-semibold text-[#11231e]">
                  <span>Total Amount</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <h3 className="mt-5 font-serif text-xl font-semibold text-[#11231e]">
                Shipping Details
              </h3>
              <div className="mt-3 space-y-3">
                <input
                  type="text"
                  required
                  value={shippingForm.fullName}
                  onChange={(e) =>
                    setShippingForm({
                      ...shippingForm,
                      fullName: e.target.value,
                    })
                  }
                  placeholder="Full Name *"
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={shippingForm.address}
                  onChange={(e) =>
                    setShippingForm({
                      ...shippingForm,
                      address: e.target.value,
                    })
                  }
                  placeholder="Street Address *"
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={shippingForm.city}
                    onChange={(e) =>
                      setShippingForm({ ...shippingForm, city: e.target.value })
                    }
                    placeholder="City *"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={shippingForm.pincode}
                    onChange={(e) =>
                      setShippingForm({
                        ...shippingForm,
                        pincode: e.target.value,
                      })
                    }
                    placeholder="PIN Code *"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#11231e] py-3.5 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
              >
                Checkout • ₹{total}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
