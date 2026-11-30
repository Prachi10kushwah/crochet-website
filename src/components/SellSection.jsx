import React, { useState } from "react";
import { PlusCircle, Sparkles, Trash2, Store } from "lucide-react";

const EMOJI_OPTIONS = ["🧶", "🌼", "👜", "🐮", "👒", "🌸", "🎀", "🧸", "🧣"];
const CATEGORY_OPTIONS = [
  "Bags",
  "Plushies",
  "Apparel",
  "Home Decor",
  "Accessories",
];

const SellSection = ({ user, sellerProducts, onAddProduct, onRemoveProduct }) => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "Bags",
    seller: user?.name ? `${user.name}'s Studio` : "",
    material: "",
    description: "",
    emoji: "🧶",
  });
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const numericPrice = Number(form.price);
    if (!form.title.trim() || !form.seller.trim() || !form.description.trim()) {
      setError("Please fill in the item name, your studio name, and description.");
      return;
    }
    if (!numericPrice || numericPrice <= 0) {
      setError("Please enter a valid price greater than ₹0.");
      return;
    }

    const newProduct = {
      id: `user-prod-${Date.now()}`,
      title: form.title.trim(),
      price: Math.round(numericPrice),
      category: form.category,
      seller: form.seller.trim(),
      rating: 5.0,
      reviews: 1,
      material: form.material.trim() || "Handmade Cotton Yarn",
      badge: "Community Seller",
      emoji: form.emoji,
      bgTone: "bg-[#f4e5df]",
      description: form.description.trim(),
      isUserListed: true,
    };

    onAddProduct(newProduct);
    setSuccessMsg(
      `"${newProduct.title}" is now live in the Shop section!`
    );
    setForm({
      title: "",
      price: "",
      category: "Bags",
      seller: form.seller,
      material: "",
      description: "",
      emoji: "🧶",
    });
  };

  return (
    <section id="sell" className="border-t border-[#eadfd5] bg-[#fffaf5] py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c47f87]">
              Seller Studio
            </p>
            <h2 className="mt-1 text-3xl font-semibold text-[#5c4638] sm:text-4xl">
              Sell Your Crochet Creations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#806b5d] sm:text-base">
              Turn your handmade hobby into a cozy mini-store. List bags,
              plushies, coasters, or wearables in seconds—they appear directly
              in the YarnBloom Shop!
            </p>

            <div className="mt-6 space-y-3 rounded-3xl border border-[#eadfd5] bg-[#f4e5df]/50 p-5">
              <div className="flex items-start gap-3">
                <Store size={18} className="mt-0.5 shrink-0 text-[#c47f87]" />
                <div>
                  <p className="text-sm font-semibold text-[#5c4638]">
                    Instant Live Listing
                  </p>
                  <p className="text-xs text-[#806b5d]">
                    Your product shows up in the Shop catalog immediately.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-[#c47f87]" />
                <div>
                  <p className="text-sm font-semibold text-[#5c4638]">
                    Made for Indie Makers
                  </p>
                  <p className="text-xs text-[#806b5d]">
                    Highlight your yarn material and handmade story.
                  </p>
                </div>
              </div>
            </div>

            {/* User's Listed Items */}
            {sellerProducts.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-[#5c4638]">
                  Your Listed Creations ({sellerProducts.length})
                </h3>
                <div className="mt-3 space-y-2.5">
                  {sellerProducts.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-2xl border border-[#eadfd5] bg-white px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{item.emoji}</span>
                        <div>
                          <p className="text-sm font-medium text-[#5c4638]">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#806b5d]">
                            ₹{item.price} • {item.category}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveProduct(item.id)}
                        className="rounded-full p-1.5 text-[#806b5d] hover:bg-[#f4e5df] hover:text-[#c47f87]"
                        aria-label="Remove listing"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#eadfd5] bg-white p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-xl font-semibold text-[#5c4638]">
                List a New Handmade Item
              </h3>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">
                  {error}
                </div>
              )}

              {successMsg && (
                <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
                  <span>{successMsg}</span>
                  <a href="#shop" className="font-semibold underline">
                    View in Shop
                  </a>
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
                    Item Name *
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Lavender Sunflower Pouch"
                    className="w-full rounded-xl border border-[#eadfd5] bg-[#fffaf5] px-3.5 py-2.5 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="e.g. 550"
                    className="w-full rounded-xl border border-[#eadfd5] bg-[#fffaf5] px-3.5 py-2.5 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#eadfd5] bg-[#fffaf5] px-3.5 py-2.5 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
                    Your Studio / Seller Name *
                  </label>
                  <input
                    type="text"
                    value={form.seller}
                    onChange={(e) =>
                      setForm({ ...form, seller: e.target.value })
                    }
                    placeholder="e.g. Prachi's Crochet Corner"
                    className="w-full rounded-xl border border-[#eadfd5] bg-[#fffaf5] px-3.5 py-2.5 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
                  Yarn / Material Used
                </label>
                <input
                  type="text"
                  value={form.material}
                  onChange={(e) =>
                    setForm({ ...form, material: e.target.value })
                  }
                  placeholder="e.g. 100% Soft Cotton Yarn"
                  className="w-full rounded-xl border border-[#eadfd5] bg-[#fffaf5] px-3.5 py-2.5 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
                  Choose Item Icon
                </label>
                <div className="flex flex-wrap gap-2">
                  {EMOJI_OPTIONS.map((em) => (
                    <button
                      type="button"
                      key={em}
                      onClick={() => setForm({ ...form, emoji: em })}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xl transition ${
                        form.emoji === em
                          ? "border-[#c47f87] bg-[#f4e5df]"
                          : "border-[#eadfd5] bg-[#fffaf5] hover:border-[#c47f87]/60"
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
                  Description *
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe size, colors, care tips, and what makes it special..."
                  className="w-full rounded-xl border border-[#eadfd5] bg-[#fffaf5] px-3.5 py-2.5 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c47f87] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#b56f77]"
              >
                <PlusCircle size={17} />
                Publish to YarnBloom Shop
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SellSection;
