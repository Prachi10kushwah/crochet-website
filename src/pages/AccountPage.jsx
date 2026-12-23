import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Bookmark,
  CheckCircle2,
  Download,
  Heart,
  LogOut,
  Package,
  User,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import { downloadOrderInvoice } from "../utils/invoice";

const ORDER_STEPS = ["Confirmed", "Crafting", "Shipped", "Delivered"];

const AccountPage = () => {
  const {
    user,
    setUser,
    signupUser,
    loginUser,
    orders,
    wishlist,
    savedTutorials,
    toggleSaveTutorial,
    showToast,
  } = useStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") || "profile"
  );
  const [authMode, setAuthMode] = useState("login"); // login | signup
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError("");

    if (authMode === "signup") {
      if (
        !form.name.trim() ||
        !form.email.trim() ||
        !form.password ||
        !form.confirmPassword
      ) {
        setAuthError(
          "Please fill in your name, email, password, and confirm password."
        );
        return;
      }
      if (form.password !== form.confirmPassword) {
        setAuthError(
          "Passwords do not match. Please re-enter the same password."
        );
        return;
      }
      const res = signupUser(form);
      if (!res.ok) setAuthError(res.error);
      else setForm({ name: "", email: "", password: "", confirmPassword: "" });
    } else {
      const res = loginUser(form);
      if (!res.ok) setAuthError(res.error);
      else setForm({ name: "", email: "", password: "", confirmPassword: "" });
    }
  };

  if (!user) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#FDECE2] px-5 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-8 shadow-sm">
          <div className="flex gap-2 rounded-full bg-[#FDECE2] p-1">
            <button
              onClick={() => {
                setAuthMode("login");
                setAuthError("");
              }}
              className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${
                authMode === "login"
                  ? "bg-[#11231e] text-[#FDECE2]"
                  : "text-[#11231e]"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setAuthMode("signup");
                setAuthError("");
              }}
              className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${
                authMode === "signup"
                  ? "bg-[#11231e] text-[#FDECE2]"
                  : "text-[#11231e]"
              }`}
            >
              Sign Up
            </button>
          </div>

          <h1 className="mt-6 font-serif text-3xl font-bold text-[#11231e]">
            {authMode === "login" ? "Welcome Back" : "Create Your Account"}
          </h1>
          <p className="mt-1 text-sm text-[#5C6B66]">
            Access your orders, saved tutorials, and wishlist.
          </p>

          {authError && (
            <div className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            {authMode === "signup" && (
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Prachi Sharma"
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                Password
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
              />
            </div>

            {authMode === "signup" && (
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                  Re-enter Password
                </label>
                <input
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm({ ...form, confirmPassword: e.target.value })
                  }
                  placeholder="Re-enter your password"
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#11231e] py-3 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
            >
              {authMode === "login" ? "Login" : "Sign Up"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "profile", label: "My Profile", icon: User },
    { id: "orders", label: `My Orders (${orders.length})`, icon: Package },
    { id: "wishlist", label: `My Wishlist (${wishlist.length})`, icon: Heart },
    {
      id: "tutorials",
      label: `My Tutorials (${savedTutorials.length})`,
      icon: Bookmark,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDECE2] py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8CFC0] pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
              Member Account
            </p>
            <h1 className="mt-1 font-serif text-4xl font-bold text-[#11231e]">
              Hello, {user.name}
            </h1>
          </div>
          <button
            onClick={() => {
              setUser(null);
              showToast("Signed out");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#11231e] px-5 py-2 text-xs font-semibold text-[#11231e] hover:bg-[#11231e] hover:text-[#FDECE2]"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => changeTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeTab === t.id
                    ? "bg-[#11231e] text-[#FDECE2]"
                    : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
                }`}
              >
                <Icon size={14} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          {activeTab === "profile" && (
            <div className="max-w-xl rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                Profile Details
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  <span className="font-semibold text-[#11231e]">Name:</span>{" "}
                  {user.name}
                </p>
                <p>
                  <span className="font-semibold text-[#11231e]">Email:</span>{" "}
                  {user.email}
                </p>
                <p>
                  <span className="font-semibold text-[#11231e]">
                    Member Since:
                  </span>{" "}
                  {user.joined || "2026"}
                </p>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-10 text-center">
                  <p className="font-serif text-2xl font-semibold text-[#11231e]">
                    No orders yet
                  </p>
                  <Link
                    to="/shop"
                    className="mt-4 inline-block rounded-full bg-[#11231e] px-6 py-2.5 text-xs font-medium text-[#FDECE2]"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                orders.map((order) => {
                  const activeStepIdx = Math.max(
                    0,
                    ORDER_STEPS.indexOf(order.status || "Confirmed")
                  );
                  return (
                    <div
                      key={order.id}
                      className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8CFC0] pb-4">
                        <div>
                          <p className="font-semibold text-[#11231e]">
                            {order.id}
                          </p>
                          <p className="text-xs text-[#5C6B66]">
                            Placed on {order.date} •{" "}
                            {order.paymentMethod || "Cash on Delivery"} (
                            {order.paymentStatus || "Confirmed"})
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-full bg-[#11231e] px-3.5 py-1 text-xs font-medium text-[#FDECE2]">
                            {order.status} • ₹{order.total}
                          </span>
                          <button
                            onClick={() => downloadOrderInvoice(order)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#11231e] bg-white px-3.5 py-1 text-xs font-semibold text-[#11231e] transition hover:bg-[#11231e] hover:text-[#FDECE2]"
                          >
                            <Download size={13} />
                            Receipt
                          </button>
                        </div>
                      </div>

                      {/* Order Tracking Timeline */}
                      <div className="mt-5">
                        <div className="grid grid-cols-4 gap-2">
                          {ORDER_STEPS.map((step, idx) => {
                            const reached = idx <= activeStepIdx;
                            return (
                              <div key={step} className="flex flex-col">
                                <div className="flex items-center gap-1.5">
                                  <CheckCircle2
                                    size={15}
                                    className={
                                      reached
                                        ? "shrink-0 text-[#11231e]"
                                        : "shrink-0 text-[#E8CFC0]"
                                    }
                                  />
                                  <span
                                    className={`text-xs font-semibold ${
                                      reached
                                        ? "text-[#11231e]"
                                        : "text-[#5C6B66]/60"
                                    }`}
                                  >
                                    {step}
                                  </span>
                                </div>
                                <div
                                  className={`mt-2 h-1.5 w-full rounded-full ${
                                    reached ? "bg-[#11231e]" : "bg-[#E8CFC0]/60"
                                  }`}
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-5 space-y-1 border-t border-[#E8CFC0] pt-3 text-sm text-[#5C6B66]">
                        {order.items.map((it) => (
                          <p key={it.cartKey}>
                            {it.qty}x{" "}
                            <strong className="text-[#11231e]">{it.name}</strong>{" "}
                            ({it.selectedColor}) — ₹{it.price * it.qty}
                            {it.customNote ? ` • Note: "${it.customNote}"` : ""}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === "wishlist" && (
            <div>
              {wishlist.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-10 text-center">
                  <p className="font-serif text-2xl font-semibold text-[#11231e]">
                    Your wishlist is empty
                  </p>
                  <Link
                    to="/shop"
                    className="mt-4 inline-block rounded-full bg-[#11231e] px-6 py-2.5 text-xs font-medium text-[#FDECE2]"
                  >
                    Explore Shop
                  </Link>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {wishlist.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "tutorials" && (
            <div>
              {savedTutorials.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-10 text-center">
                  <p className="font-serif text-2xl font-semibold text-[#11231e]">
                    No saved tutorials yet
                  </p>
                  <Link
                    to="/learn"
                    className="mt-4 inline-block rounded-full bg-[#11231e] px-6 py-2.5 text-xs font-medium text-[#FDECE2]"
                  >
                    Browse Tutorials
                  </Link>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {savedTutorials.map((tut) => (
                    <div
                      key={tut.id}
                      className="flex items-center justify-between rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5"
                    >
                      <div>
                        <span className="text-xs font-semibold text-[#6F4E37]">
                          {tut.level} • {tut.duration}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-[#11231e]">
                          {tut.title}
                        </h3>
                      </div>
                      <div className="flex gap-2">
                        <Link
                          to="/learn"
                          className="rounded-full bg-[#11231e] px-4 py-2 text-xs font-medium text-[#FDECE2]"
                        >
                          Open
                        </Link>
                        <button
                          onClick={() => toggleSaveTutorial(tut)}
                          className="rounded-full border border-[#E8CFC0] px-3 py-2 text-xs text-[#5C6B66]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AccountPage;
