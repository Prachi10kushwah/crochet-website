import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Download,
  Lock,
  Minus,
  Plus,
  Smartphone,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import ImageWithFallback from "../components/ImageWithFallback";
import { downloadOrderInvoice } from "../utils/invoice";

const BANKS = ["HDFC Bank", "State Bank of India (SBI)", "ICICI Bank", "Axis Bank"];

const CartPage = () => {
  const { cart, updateCartQty, removeFromCart, placeOrder, user } = useStore();
  const [shippingForm, setShippingForm] = useState({
    fullName: user?.name || "",
    address: "",
    city: "",
    pincode: "",
    phone: "",
  });

  const [paymentMode, setPaymentMode] = useState("online"); // online | cod
  const [onlineMethod, setOnlineMethod] = useState("upi"); // upi | card | netbanking
  const [upiId, setUpiId] = useState("");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });
  const [selectedBank, setSelectedBank] = useState(BANKS[0]);
  const [showGatewayModal, setShowGatewayModal] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;
  const total = subtotal + shipping;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (paymentMode === "cod") {
      const order = placeOrder(shippingForm, {
        method: "Cash on Delivery (COD)",
        status: "Pay on Delivery",
      });
      setPlacedOrder(order);
    } else {
      setShowGatewayModal(true);
    }
  };

  const handleCompleteTestPayment = () => {
    const labelMap = {
      upi: `Online (UPI${upiId ? `: ${upiId}` : ""})`,
      card: "Online (Credit/Debit Card)",
      netbanking: `Online (NetBanking - ${selectedBank})`,
    };
    const order = placeOrder(shippingForm, {
      method: labelMap[onlineMethod],
      status: "Paid (Test Mode)",
      ref: `PAY-${Math.floor(1000000 + Math.random() * 9000000)}`,
    });
    setShowGatewayModal(false);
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
          confirmed for ₹{placedOrder.total} ({placedOrder.paymentMethod}).
        </p>
        {placedOrder.paymentRef && (
          <p className="mt-1 text-xs text-[#6F4E37]">
            Payment Reference: {placedOrder.paymentRef}
          </p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <button
            onClick={() => downloadOrderInvoice(placedOrder)}
            className="inline-flex items-center gap-2 rounded-full bg-[#6F4E37] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5c402c]"
          >
            <Download size={16} />
            Download Invoice / Receipt
          </button>
          <Link
            to="/account?tab=orders"
            className="rounded-full bg-[#11231e] px-6 py-3 text-sm font-medium text-[#FDECE2]"
          >
            Track in My Orders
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

            {/* Order Summary, Shipping & Payment */}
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

              {/* Payment Method */}
              <h3 className="mt-6 font-serif text-xl font-semibold text-[#11231e]">
                Payment Method
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMode("online")}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    paymentMode === "online"
                      ? "border-[#11231e] bg-[#11231e] text-[#FDECE2]"
                      : "border-[#E8CFC0] bg-white text-[#11231e]"
                  }`}
                >
                  <CreditCard size={15} />
                  Online Pay (Test)
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMode("cod")}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    paymentMode === "cod"
                      ? "border-[#11231e] bg-[#11231e] text-[#FDECE2]"
                      : "border-[#E8CFC0] bg-white text-[#11231e]"
                  }`}
                >
                  <Truck size={15} />
                  Cash on Delivery
                </button>
              </div>

              {paymentMode === "online" ? (
                <div className="mt-3 rounded-2xl border border-[#E8CFC0] bg-white p-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setOnlineMethod("upi")}
                      className={`inline-flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium ${
                        onlineMethod === "upi"
                          ? "bg-[#FDECE2] text-[#11231e] font-semibold"
                          : "text-[#5C6B66]"
                      }`}
                    >
                      <Smartphone size={13} /> UPI
                    </button>
                    <button
                      type="button"
                      onClick={() => setOnlineMethod("card")}
                      className={`inline-flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium ${
                        onlineMethod === "card"
                          ? "bg-[#FDECE2] text-[#11231e] font-semibold"
                          : "text-[#5C6B66]"
                      }`}
                    >
                      <CreditCard size={13} /> Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setOnlineMethod("netbanking")}
                      className={`inline-flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium ${
                        onlineMethod === "netbanking"
                          ? "bg-[#FDECE2] text-[#11231e] font-semibold"
                          : "text-[#5C6B66]"
                      }`}
                    >
                      <Building2 size={13} /> NetBanking
                    </button>
                  </div>

                  {onlineMethod === "upi" && (
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="Enter UPI ID (e.g. prachi@okaxis)"
                      className="mt-3 w-full rounded-xl border border-[#E8CFC0] px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none"
                    />
                  )}

                  {onlineMethod === "card" && (
                    <div className="mt-3 space-y-2">
                      <input
                        type="text"
                        value={cardDetails.number}
                        onChange={(e) =>
                          setCardDetails({
                            ...cardDetails,
                            number: e.target.value,
                          })
                        }
                        placeholder="Test Card Number (e.g. 4242 •••• •••• 4242)"
                        className="w-full rounded-xl border border-[#E8CFC0] px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={cardDetails.expiry}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              expiry: e.target.value,
                            })
                          }
                          placeholder="MM/YY"
                          className="rounded-xl border border-[#E8CFC0] px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none"
                        />
                        <input
                          type="password"
                          value={cardDetails.cvv}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              cvv: e.target.value,
                            })
                          }
                          placeholder="CVV"
                          className="rounded-xl border border-[#E8CFC0] px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {onlineMethod === "netbanking" && (
                    <select
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="mt-3 w-full rounded-xl border border-[#E8CFC0] px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none"
                    >
                      {BANKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              ) : (
                <p className="mt-3 rounded-xl bg-[#FDECE2]/70 px-3.5 py-2.5 text-xs text-[#5C6B66]">
                  Pay in cash or UPI when your handmade parcel arrives.
                </p>
              )}

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#11231e] py-3.5 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
              >
                {paymentMode === "online"
                  ? `Proceed to Pay • ₹${total}`
                  : `Place COD Order • ₹${total}`}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Simulated Razorpay / Stripe Test Checkout Modal */}
      {showGatewayModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setShowGatewayModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8CFC0] pb-4">
              <div className="flex items-center gap-2">
                <Lock size={17} className="text-[#11231e]" />
                <span className="font-serif text-xl font-bold text-[#11231e]">
                  YarnBloom Test Checkout
                </span>
              </div>
              <button
                onClick={() => setShowGatewayModal(false)}
                className="rounded-full p-1 text-[#5C6B66] hover:bg-[#F5DFD2]"
                aria-label="Close payment modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 rounded-2xl bg-[#11231e] p-4 text-[#FDECE2]">
              <p className="text-xs uppercase tracking-wider text-[#D99B82]">
                Test Mode (Razorpay / Stripe Demo)
              </p>
              <p className="mt-1 font-serif text-3xl font-bold">₹{total}</p>
              <p className="mt-1 text-xs text-[#FDECE2]/75">
                Method: {onlineMethod.toUpperCase()} •{" "}
                {shippingForm.fullName || "Customer"}
              </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#5C6B66]">
              This is a safe test payment simulation—no real money is charged.
              Click below to confirm test payment.
            </p>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setShowGatewayModal(false)}
                className="flex-1 rounded-full border border-[#E8CFC0] bg-white py-2.5 text-xs font-semibold text-[#5C6B66]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCompleteTestPayment}
                className="flex-1 rounded-full bg-[#11231e] py-2.5 text-xs font-semibold text-[#FDECE2] hover:bg-[#2A3F38]"
              >
                Simulate Payment Success
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
