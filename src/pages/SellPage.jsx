import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Store, Trash2, Upload } from "lucide-react";
import { CATEGORIES } from "../data/crochetData";
import { useStore } from "../context/StoreContext";
import ImageWithFallback from "../components/ImageWithFallback";

const SellPage = () => {
  const {
    user,
    sellerProfile,
    setSellerProfile,
    sellerProducts,
    addSellerProduct,
    deleteSellerProduct,
    showToast,
  } = useStore();

  const [regForm, setRegForm] = useState({
    studioName: sellerProfile?.studioName || "",
    email: sellerProfile?.email || user?.email || "",
    location: sellerProfile?.location || "",
    bio: sellerProfile?.bio || "",
  });

  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    category: CATEGORIES[0].name,
    price: "",
    stock: "5",
    colors: "Warm Cream, Dusty Rose",
    customizable: true,
    imageUrl: "",
  });
  const [uploadedPreview, setUploadedPreview] = useState("");
  const [formError, setFormError] = useState("");

  const handleRegisterSeller = (e) => {
    e.preventDefault();
    if (!regForm.studioName.trim() || !regForm.email.trim()) return;
    setSellerProfile({
      studioName: regForm.studioName.trim(),
      email: regForm.email.trim(),
      location: regForm.location.trim() || "India",
      bio: regForm.bio.trim() || "Handmade crochet studio on YarnBloom.",
    });
    showToast("Seller Studio activated!");
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const numericPrice = Number(productForm.price);
    const numericStock = Number(productForm.stock);

    if (!productForm.name.trim() || !productForm.description.trim()) {
      setFormError("Please enter a product name and description.");
      return;
    }
    if (!numericPrice || numericPrice <= 0) {
      setFormError("Please enter a valid price.");
      return;
    }

    const finalImage =
      uploadedPreview ||
      productForm.imageUrl.trim() ||
      CATEGORIES.find((c) => c.name === productForm.category)?.image ||
      "";

    const newProduct = {
      id: `seller-${Date.now()}`,
      name: productForm.name.trim(),
      price: Math.round(numericPrice),
      category: productForm.category,
      createdAt: new Date().toISOString().slice(0, 10),
      featured: true,
      stock: Math.max(1, Math.round(numericStock || 1)),
      customizable: productForm.customizable,
      colors: productForm.colors
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      seller: {
        name: sellerProfile?.studioName || "Independent Maker",
        location: sellerProfile?.location || "India",
        rating: 5.0,
        sales: 1,
      },
      rating: 5.0,
      reviewsCount: 0,
      description: productForm.description.trim(),
      images: [finalImage],
      reviews: [],
    };

    addSellerProduct(newProduct);
    setProductForm({
      name: "",
      description: "",
      category: CATEGORIES[0].name,
      price: "",
      stock: "5",
      colors: "Warm Cream, Dusty Rose",
      customizable: true,
      imageUrl: "",
    });
    setUploadedPreview("");
  };

  return (
    <div className="min-h-screen bg-[#FDECE2] py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Become a Seller Banner */}
        <div className="rounded-3xl bg-[#11231e] p-8 text-[#FDECE2] sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D99B82]">
            Sell With YarnBloom
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Turn Your Creativity into a Business.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FDECE2]/80 sm:text-base">
            Join independent crochet artists selling handmade flowers, tote
            bags, plushies, and custom gifts directly to craft lovers.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Seller Registration / Profile */}
          <div className="space-y-6 lg:col-span-5">
            {sellerProfile ? (
              <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#11231e] text-[#FDECE2]">
                    <Store size={22} />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6F4E37]">
                      Active Seller Profile
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                      {sellerProfile.studioName}
                    </h2>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#5C6B66]">
                  {sellerProfile.bio}
                </p>
                <p className="mt-2 text-xs text-[#6F4E37]">
                  {sellerProfile.location} • {sellerProfile.email}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleRegisterSeller}
                className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6"
              >
                <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                  Seller Registration
                </h2>
                <p className="mt-1 text-xs text-[#5C6B66]">
                  Create your studio profile to personalize your listings.
                </p>

                <div className="mt-4 space-y-3.5">
                  <input
                    type="text"
                    required
                    value={regForm.studioName}
                    onChange={(e) =>
                      setRegForm({ ...regForm, studioName: e.target.value })
                    }
                    placeholder="Studio / Shop Name *"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={regForm.email}
                    onChange={(e) =>
                      setRegForm({ ...regForm, email: e.target.value })
                    }
                    placeholder="Contact Email *"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={regForm.location}
                    onChange={(e) =>
                      setRegForm({ ...regForm, location: e.target.value })
                    }
                    placeholder="City, Country (e.g. Jaipur, India)"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={regForm.bio}
                    onChange={(e) =>
                      setRegForm({ ...regForm, bio: e.target.value })
                    }
                    placeholder="Short studio story..."
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#11231e] py-2.5 text-sm font-medium text-[#FDECE2] hover:bg-[#2A3F38]"
                  >
                    Activate Seller Profile
                  </button>
                </div>
              </form>
            )}

            {/* Seller Dashboard */}
            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl font-bold text-[#11231e]">
                  Seller Dashboard ({sellerProducts.length})
                </h3>
                <Link
                  to="/shop"
                  className="text-xs font-medium text-[#6F4E37] underline"
                >
                  View Shop
                </Link>
              </div>

              {sellerProducts.length === 0 ? (
                <p className="mt-3 text-sm text-[#5C6B66]">
                  No products listed yet. Submit your first crochet piece on the
                  right!
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {sellerProducts.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-[#E8CFC0] bg-white p-3"
                    >
                      <ImageWithFallback
                        src={item.images?.[0]}
                        alt={item.name}
                        className="h-14 w-14 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#11231e]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5C6B66]">
                          ₹{item.price} • Stock: {item.stock}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteSellerProduct(item.id)}
                        className="rounded-full p-2 text-[#5C6B66] hover:bg-[#F5DFD2] hover:text-[#11231e]"
                        aria-label="Delete product"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Submit Product Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleProductSubmit}
              className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 sm:p-8"
            >
              <h2 className="font-serif text-3xl font-bold text-[#11231e]">
                List a Handmade Product
              </h2>
              <p className="mt-1 text-sm text-[#5C6B66]">
                Published items appear immediately in the YarnBloom Shop.
              </p>

              {formError && (
                <div className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">
                  {formError}
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm({ ...productForm, name: e.target.value })
                    }
                    placeholder="e.g. Handmade Sunflower Crochet Bouquet"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Category
                  </label>
                  <select
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        category: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: e.target.value })
                    }
                    placeholder="e.g. 799"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Available Stock
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={productForm.stock}
                    onChange={(e) =>
                      setProductForm({ ...productForm, stock: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Available Colors
                  </label>
                  <input
                    type="text"
                    value={productForm.colors}
                    onChange={(e) =>
                      setProductForm({ ...productForm, colors: e.target.value })
                    }
                    placeholder="Cream, Peach, Sage"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Upload Product Image (or paste URL)
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#11231e] bg-white px-4 py-2 text-xs font-medium text-[#11231e] hover:bg-[#FDECE2]">
                      <Upload size={14} />
                      Upload Photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                    <input
                      type="url"
                      value={productForm.imageUrl}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          imageUrl: e.target.value,
                        })
                      }
                      placeholder="https://..."
                      className="flex-1 rounded-xl border border-[#E8CFC0] bg-white px-4 py-2 text-sm focus:border-[#11231e] focus:outline-none"
                    />
                  </div>
                  {uploadedPreview && (
                    <img
                      src={uploadedPreview}
                      alt="Preview"
                      className="mt-3 h-28 w-28 rounded-xl border border-[#E8CFC0] object-cover"
                    />
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Product Description *
                  </label>
                  <textarea
                    rows={3}
                    value={productForm.description}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        description: e.target.value,
                      })
                    }
                    placeholder="Describe yarn type, dimensions, care instructions..."
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="inline-flex items-center gap-2 text-sm text-[#11231e]">
                    <input
                      type="checkbox"
                      checked={productForm.customizable}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          customizable: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#11231e]"
                    />
                    Customization available (buyers can request custom colors or
                    notes)
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#11231e] py-3.5 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
              >
                <PlusCircle size={17} />
                Submit Product
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellPage;
