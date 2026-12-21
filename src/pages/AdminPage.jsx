import React, { useState } from "react";
import {
  BookOpen,
  Lock,
  LogOut,
  Package,
  PlusCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { CATEGORIES } from "../data/crochetData";
import { useStore } from "../context/StoreContext";
import ImageWithFallback from "../components/ImageWithFallback";

const ORDER_STATUSES = ["Confirmed", "Crafting", "Shipped", "Delivered"];
const REQUEST_STATUSES = [
  "Pending Quote",
  "Awaiting Customer Approval",
  "Revision Requested",
  "Customer Approved",
  "In Progress",
  "Completed",
  "Ready to Ship",
  "Shipped",
  "Delivered",
];

const AdminCustomRequestCard = ({ req, onUpdate }) => {
  const [quoteInput, setQuoteInput] = useState(req.quotedPrice || "");
  const [replyInput, setReplyInput] = useState(req.adminReply || "");

  const handleSendQuote = (e) => {
    e.preventDefault();
    if (!String(quoteInput).trim()) return;
    onUpdate(
      req.id,
      {
        quotedPrice: String(quoteInput).trim(),
        adminReply: replyInput.trim(),
        status: "Awaiting Customer Approval",
        customerConfirmed: false,
      },
      `Quote ₹${String(quoteInput).trim()} sent to customer for confirmation`
    );
  };

  const canStartWork =
    req.customerConfirmed ||
    req.status === "Customer Approved" ||
    req.status === "In Progress" ||
    req.status === "Completed" ||
    req.status === "Ready to Ship" ||
    req.status === "Shipped" ||
    req.status === "Delivered";

  return (
    <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8CFC0] pb-4">
        <div className="flex gap-4">
          {req.referenceImage && (
            <img
              src={req.referenceImage}
              alt="Reference"
              className="h-20 w-20 shrink-0 rounded-2xl border border-[#E8CFC0] object-cover"
            />
          )}
          <div>
            <p className="text-xs font-semibold text-[#6F4E37]">
              {req.id} • {req.date}
            </p>
            <h3 className="font-serif text-2xl font-bold text-[#11231e]">
              {req.itemType}
            </h3>
            <p className="text-xs text-[#5C6B66]">
              By <strong className="text-[#11231e]">{req.customerName}</strong>{" "}
              ({req.contact})
            </p>
            <p className="mt-1 text-xs text-[#5C6B66]">
              Colors: {req.colors} • Size: {req.size} • Budget: {req.budget}
              {req.neededBy ? ` • Needed by: ${req.neededBy}` : ""}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <select
            value={req.status}
            onChange={(e) => onUpdate(req.id, { status: e.target.value })}
            className="rounded-full border border-[#11231e] bg-white px-4 py-1.5 text-xs font-semibold text-[#11231e]"
          >
            {REQUEST_STATUSES.map((st) => {
              const locked =
                (st === "In Progress" ||
                  st === "Completed" ||
                  st === "Ready to Ship" ||
                  st === "Shipped" ||
                  st === "Delivered") &&
                !canStartWork;
              return (
                <option key={st} value={st} disabled={locked}>
                  {st}
                  {locked ? " (Needs Customer OK)" : ""}
                </option>
              );
            })}
          </select>
          {!canStartWork && req.status === "Awaiting Customer Approval" && (
            <span className="text-[11px] font-medium text-[#6F4E37]">
              Waiting for customer confirmation
            </span>
          )}
        </div>
      </div>

      <p className="mt-3 text-sm text-[#11231e]">{req.description}</p>

      {req.shippingDetails && (
        <div className="mt-3 rounded-2xl border border-[#E8CFC0] bg-[#FDECE2]/50 p-3.5 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#6F4E37]">
            Customer Shipping Address
          </p>
          <p className="mt-1 font-medium text-[#11231e]">
            {req.shippingDetails.fullName} • {req.shippingDetails.phone}
          </p>
          <p className="text-[#5C6B66]">
            {req.shippingDetails.address}, {req.shippingDetails.city} -{" "}
            {req.shippingDetails.pincode}
          </p>
        </div>
      )}

      <form
        onSubmit={handleSendQuote}
        className="mt-4 grid gap-3 sm:grid-cols-12"
      >
        <input
          type="number"
          min="1"
          required
          value={quoteInput}
          onChange={(e) => setQuoteInput(e.target.value)}
          placeholder="Quoted Price (₹) *"
          className="rounded-xl border border-[#E8CFC0] bg-white px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none sm:col-span-3"
        />
        <input
          type="text"
          value={replyInput}
          onChange={(e) => setReplyInput(e.target.value)}
          placeholder="Studio note / crafting timeline for buyer..."
          className="rounded-xl border border-[#E8CFC0] bg-white px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none sm:col-span-6"
        />
        <button
          type="submit"
          className="rounded-full bg-[#11231e] px-4 py-2 text-xs font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38] sm:col-span-3"
        >
          {req.quotedPrice ? "Update & Ask Customer" : "Send Quote"}
        </button>
      </form>
    </div>
  );
};

const AdminPage = () => {
  const {
    isAdmin,
    loginAdmin,
    logoutAdmin,
    products,
    addProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    customRequests,
    updateCustomRequest,
    tutorials,
    addTutorial,
    deleteTutorial,
  } = useStore();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("products");

  const [productForm, setProductForm] = useState({
    name: "",
    category: CATEGORIES[0].name,
    price: "",
    stock: "10",
    colors: "Warm Cream, Dusty Rose",
    description: "",
    imageUrl: "",
    customizable: true,
    featured: true,
  });
  const [uploadedPreview, setUploadedPreview] = useState("");

  const [tutorialForm, setTutorialForm] = useState({
    title: "",
    category: "Crochet Flowers",
    level: "Beginner",
    duration: "25 mins",
    youtubeEmbedUrl: "",
    description: "",
    yarnAndHook: "",
    materialsText: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError("");
    const ok = loginAdmin(adminId, password);
    if (!ok) {
      setLoginError("Invalid Admin ID or Password. Access denied.");
    } else {
      setAdminId("");
      setPassword("");
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setUploadedPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const numericPrice = Number(productForm.price);
    if (!productForm.name.trim() || !numericPrice || numericPrice <= 0) return;

    const finalImg =
      uploadedPreview ||
      productForm.imageUrl.trim() ||
      CATEGORIES.find((c) => c.name === productForm.category)?.image ||
      "";

    addProduct({
      id: `yb-admin-${Date.now()}`,
      name: productForm.name.trim(),
      price: Math.round(numericPrice),
      category: productForm.category,
      createdAt: new Date().toISOString().slice(0, 10),
      featured: productForm.featured,
      stock: Math.max(1, Number(productForm.stock) || 1),
      customizable: productForm.customizable,
      colors: productForm.colors
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      seller: {
        name: "YarnBloom Studio",
        location: "Khargone & Indore, India",
        rating: 5.0,
        sales: 100,
      },
      rating: 5.0,
      reviewsCount: 0,
      description:
        productForm.description.trim() ||
        "Handcrafted crochet creation made with love at YarnBloom Studio.",
      images: [finalImg],
      reviews: [],
    });

    setProductForm({
      name: "",
      category: CATEGORIES[0].name,
      price: "",
      stock: "10",
      colors: "Warm Cream, Dusty Rose",
      description: "",
      imageUrl: "",
      customizable: true,
      featured: true,
    });
    setUploadedPreview("");
  };

  const handleAddTutorial = (e) => {
    e.preventDefault();
    if (!tutorialForm.title.trim()) return;

    addTutorial({
      id: `tut-admin-${Date.now()}`,
      title: tutorialForm.title.trim(),
      category: tutorialForm.category,
      level: tutorialForm.level,
      duration: tutorialForm.duration.trim() || "25 mins",
      thumbnail:
        "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=800&q=80",
      youtubeEmbedUrl:
        tutorialForm.youtubeEmbedUrl.trim() ||
        "https://www.youtube.com/embed/aAxGTnVNJiE",
      description:
        tutorialForm.description.trim() ||
        "Step-by-step crochet tutorial from YarnBloom Studio.",
      materials: tutorialForm.materialsText
        ? tutorialForm.materialsText
            .split(",")
            .map((m) => m.trim())
            .filter(Boolean)
        : ["Cotton Yarn", "3.5 mm Crochet Hook", "Scissors"],
      yarnAndHook:
        tutorialForm.yarnAndHook.trim() ||
        "Medium 4-ply cotton yarn with 3.5 mm hook.",
      introduction:
        tutorialForm.description.trim() ||
        "Follow these clear steps to craft this crochet piece.",
      steps: [
        {
          title: "Prepare Yarn & Foundation",
          instruction: "Start with a magic ring or foundation chain as guided.",
          image:
            "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=600&q=80",
        },
      ],
      tips: ["Keep stitch tension even throughout the project."],
      finalResultImage:
        "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=800&q=80",
    });

    setTutorialForm({
      title: "",
      category: "Crochet Flowers",
      level: "Beginner",
      duration: "25 mins",
      youtubeEmbedUrl: "",
      description: "",
      yarnAndHook: "",
      materialsText: "",
    });
  };

  if (!isAdmin) {
    return (
      <div className="flex min-h-[78vh] items-center justify-center bg-[#FDECE2] px-5 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-8 shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#11231e] text-[#FDECE2]">
              <Lock size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6F4E37]">
                Restricted Access
              </p>
              <h1 className="font-serif text-3xl font-bold text-[#11231e]">
                Admin Portal
              </h1>
            </div>
          </div>

          <p className="mt-3 text-sm text-[#5C6B66]">
            Authorized YarnBloom administrator credentials required.
          </p>

          {loginError && (
            <div className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                Admin ID
              </label>
              <input
                type="text"
                required
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="Enter Admin ID"
                className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm text-[#11231e] focus:border-[#11231e] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm text-[#11231e] focus:border-[#11231e] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#11231e] py-3 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
            >
              Unlock Admin Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <div className="min-h-screen bg-[#FDECE2] py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8CFC0] pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#11231e] text-[#FDECE2]">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
                YarnBloom Control Center
              </p>
              <h1 className="font-serif text-3xl font-bold text-[#11231e] sm:text-4xl">
                Welcome, Prachi Kushwah
              </h1>
            </div>
          </div>

          <button
            onClick={logoutAdmin}
            className="inline-flex items-center gap-2 rounded-full border border-[#11231e] px-5 py-2.5 text-xs font-semibold text-[#11231e] transition hover:bg-[#11231e] hover:text-[#FDECE2]"
          >
            <LogOut size={15} />
            Logout Admin
          </button>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              Total Products
            </p>
            <p className="mt-2 font-serif text-4xl font-bold text-[#11231e]">
              {products.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              Total Orders
            </p>
            <p className="mt-2 font-serif text-4xl font-bold text-[#11231e]">
              {orders.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              Total Revenue
            </p>
            <p className="mt-2 font-serif text-4xl font-bold text-[#11231e]">
              ₹{totalRevenue}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              Learning Tutorials
            </p>
            <p className="mt-2 font-serif text-4xl font-bold text-[#11231e]">
              {tutorials.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          <button
            onClick={() => setActiveTab("products")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeTab === "products"
                ? "bg-[#11231e] text-[#FDECE2]"
                : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
            }`}
          >
            <ShoppingBag size={15} /> Manage Products
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeTab === "orders"
                ? "bg-[#11231e] text-[#FDECE2]"
                : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
            }`}
          >
            <Package size={15} /> Manage Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab("tutorials")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeTab === "tutorials"
                ? "bg-[#11231e] text-[#FDECE2]"
                : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
            }`}
          >
            <BookOpen size={15} /> Manage Tutorials
          </button>
          <button
            onClick={() => setActiveTab("custom")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeTab === "custom"
                ? "bg-[#11231e] text-[#FDECE2]"
                : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
            }`}
          >
            <Sparkles size={15} /> Custom Requests ({customRequests.length})
          </button>
        </div>

        {/* Tab 1: Products */}
        {activeTab === "products" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddProduct}
              className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-5"
            >
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                Add New Crochet Product
              </h2>

              <div className="mt-4 space-y-3.5">
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) =>
                    setProductForm({ ...productForm, name: e.target.value })
                  }
                  placeholder="Product Name *"
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        category: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-3 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    required
                    min="1"
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: e.target.value })
                    }
                    placeholder="Price (₹) *"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    min="1"
                    value={productForm.stock}
                    onChange={(e) =>
                      setProductForm({ ...productForm, stock: e.target.value })
                    }
                    placeholder="Stock"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={productForm.colors}
                    onChange={(e) =>
                      setProductForm({ ...productForm, colors: e.target.value })
                    }
                    placeholder="Colors (comma separated)"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#11231e] bg-white px-4 py-2 text-xs font-medium text-[#11231e]">
                    <Upload size={13} /> Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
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
                    placeholder="Or paste image URL"
                    className="flex-1 rounded-xl border border-[#E8CFC0] bg-white px-3 py-2 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                {uploadedPreview && (
                  <img
                    src={uploadedPreview}
                    alt="Preview"
                    className="h-20 w-20 rounded-xl border border-[#E8CFC0] object-cover"
                  />
                )}

                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      description: e.target.value,
                    })
                  }
                  placeholder="Product description..."
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#11231e] py-3 text-sm font-semibold text-[#FDECE2] hover:bg-[#2A3F38]"
                >
                  <PlusCircle size={16} /> Publish Product
                </button>
              </div>
            </form>

            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-7">
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                All Catalog Products ({products.length})
              </h2>
              <div className="mt-4 max-h-[540px] space-y-3 overflow-y-auto pr-1">
                {products.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 rounded-2xl border border-[#E8CFC0] bg-white p-3"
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
                        {item.category} • ₹{item.price} • Stock: {item.stock}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteProduct(item.id)}
                      className="rounded-full p-2 text-[#5C6B66] hover:bg-[#F5DFD2] hover:text-[#11231e]"
                      aria-label="Delete product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Orders */}
        {activeTab === "orders" && (
          <div className="mt-8 space-y-4">
            {orders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-12 text-center">
                <p className="font-serif text-2xl font-semibold text-[#11231e]">
                  No customer orders yet
                </p>
                <p className="mt-1 text-sm text-[#5C6B66]">
                  Orders placed from the Cart & Checkout page will appear here.
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8CFC0] pb-4">
                    <div>
                      <p className="text-base font-bold text-[#11231e]">
                        {order.id} — {order.shippingDetails?.fullName || "Customer"}
                      </p>
                      <p className="text-xs text-[#5C6B66]">
                        {order.date} • {order.shippingDetails?.address},{" "}
                        {order.shippingDetails?.city} (
                        {order.shippingDetails?.pincode})
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-base font-semibold text-[#11231e]">
                        ₹{order.total}
                      </span>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value)
                        }
                        className="rounded-full border border-[#11231e] bg-white px-4 py-1.5 text-xs font-semibold text-[#11231e]"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-3 space-y-1 text-sm text-[#5C6B66]">
                    {order.items.map((it) => (
                      <p key={it.cartKey}>
                        {it.qty}x <strong className="text-[#11231e]">{it.name}</strong> ({it.selectedColor})
                        {it.customNote ? ` — Custom: "${it.customNote}"` : ""}
                      </p>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Tutorials */}
        {activeTab === "tutorials" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddTutorial}
              className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-5"
            >
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                Add New Crochet Tutorial
              </h2>

              <div className="mt-4 space-y-3.5">
                <input
                  type="text"
                  required
                  value={tutorialForm.title}
                  onChange={(e) =>
                    setTutorialForm({ ...tutorialForm, title: e.target.value })
                  }
                  placeholder="Tutorial Title *"
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />

                <div className="grid grid-cols-3 gap-2.5">
                  <select
                    value={tutorialForm.category}
                    onChange={(e) =>
                      setTutorialForm({
                        ...tutorialForm,
                        category: e.target.value,
                      })
                    }
                    className="rounded-xl border border-[#E8CFC0] bg-white px-2.5 py-2.5 text-xs focus:border-[#11231e] focus:outline-none"
                  >
                    <option value="Crochet Flowers">Crochet Flowers</option>
                    <option value="Keychains">Keychains</option>
                    <option value="Bags">Bags</option>
                    <option value="Toys">Toys</option>
                    <option value="Accessories">Accessories</option>
                  </select>

                  <select
                    value={tutorialForm.level}
                    onChange={(e) =>
                      setTutorialForm({
                        ...tutorialForm,
                        level: e.target.value,
                      })
                    }
                    className="rounded-xl border border-[#E8CFC0] bg-white px-2.5 py-2.5 text-xs focus:border-[#11231e] focus:outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>

                  <input
                    type="text"
                    value={tutorialForm.duration}
                    onChange={(e) =>
                      setTutorialForm({
                        ...tutorialForm,
                        duration: e.target.value,
                      })
                    }
                    placeholder="25 mins"
                    className="rounded-xl border border-[#E8CFC0] bg-white px-3 py-2.5 text-xs focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <input
                  type="url"
                  value={tutorialForm.youtubeEmbedUrl}
                  onChange={(e) =>
                    setTutorialForm({
                      ...tutorialForm,
                      youtubeEmbedUrl: e.target.value,
                    })
                  }
                  placeholder="YouTube Embed URL (https://www.youtube.com/embed/...)"
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />

                <input
                  type="text"
                  value={tutorialForm.materialsText}
                  onChange={(e) =>
                    setTutorialForm({
                      ...tutorialForm,
                      materialsText: e.target.value,
                    })
                  }
                  placeholder="Materials (comma separated)"
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />

                <textarea
                  rows={3}
                  value={tutorialForm.description}
                  onChange={(e) =>
                    setTutorialForm({
                      ...tutorialForm,
                      description: e.target.value,
                    })
                  }
                  placeholder="Tutorial description..."
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                />

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#11231e] py-3 text-sm font-semibold text-[#FDECE2] hover:bg-[#2A3F38]"
                >
                  <PlusCircle size={16} /> Publish Tutorial
                </button>
              </div>
            </form>

            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-7">
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                All Tutorials ({tutorials.length})
              </h2>
              <div className="mt-4 space-y-3">
                {tutorials.map((tut) => (
                  <div
                    key={tut.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8CFC0] bg-white p-4"
                  >
                    <div>
                      <span className="text-xs font-semibold text-[#6F4E37]">
                        {tut.level} • {tut.category} • {tut.duration}
                      </span>
                      <p className="font-serif text-xl font-semibold text-[#11231e]">
                        {tut.title}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteTutorial(tut.id)}
                      className="rounded-full p-2 text-[#5C6B66] hover:bg-[#F5DFD2] hover:text-[#11231e]"
                      aria-label="Delete tutorial"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {/* Tab 4: Custom Requests */}
        {activeTab === "custom" && (
          <div className="mt-8 space-y-4">
            {customRequests.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-12 text-center">
                <p className="font-serif text-2xl font-semibold text-[#11231e]">
                  No custom crochet requests yet
                </p>
                <p className="mt-1 text-sm text-[#5C6B66]">
                  Requests submitted from the Custom Order Builder will appear
                  here.
                </p>
              </div>
            ) : (
              customRequests.map((req) => (
                <AdminCustomRequestCard
                  key={req.id}
                  req={req}
                  onUpdate={updateCustomRequest}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
