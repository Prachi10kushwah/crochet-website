import React, { useMemo, useState } from "react";
import {
  BarChart3,
  BookOpen,
  Check,
  Lock,
  LogOut,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  PlusCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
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

const AdminInquiryCard = ({ inq, onReply }) => {
  const [replyText, setReplyText] = useState(inq.adminReply || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onReply(inq.id, replyText);
  };

  return (
    <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E8CFC0] pb-3">
        <div>
          <p className="text-xs font-semibold text-[#6F4E37]">
            {inq.id} • {inq.date}
          </p>
          <h3 className="font-serif text-2xl font-bold text-[#11231e]">
            {inq.subject || "General Inquiry"}
          </h3>
          <p className="text-xs text-[#5C6B66]">
            From <strong className="text-[#11231e]">{inq.name}</strong> (
            {inq.email})
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            inq.status === "Replied"
              ? "bg-emerald-100 text-emerald-800"
              : "bg-[#11231e] text-[#FDECE2]"
          }`}
        >
          {inq.status}
        </span>
      </div>

      <p className="mt-3 text-sm text-[#11231e]">{inq.message}</p>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap gap-2.5">
        <input
          type="text"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Write your reply to this customer..."
          className="flex-1 rounded-xl border border-[#E8CFC0] bg-white px-4 py-2 text-xs focus:border-[#11231e] focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-[#11231e] px-5 py-2 text-xs font-semibold text-[#FDECE2] hover:bg-[#2A3F38]"
        >
          {inq.status === "Replied" ? "Update Reply" : "Send Reply"}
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
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    customRequests,
    updateCustomRequest,
    inquiries,
    replyToInquiry,
    tutorials,
    savedTutorials,
    addTutorial,
    deleteTutorial,
    registeredUsers,
  } = useStore();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("products");
  const [requestsSubTab, setRequestsSubTab] = useState("custom");

  // Edit product state
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    description: "",
  });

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

  // Tutorial Step Builder state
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
  const [builderSteps, setBuilderSteps] = useState([
    { title: "", instruction: "", image: "" },
  ]);
  const [builderTips, setBuilderTips] = useState([""]);

  // Analytics derived data
  const analyticsData = useMemo(() => {
    const liveDecSales = orders.reduce((s, o) => s + (o.total || 0), 0);
    const monthlySales = [
      { month: "Jul", amount: 8400 },
      { month: "Aug", amount: 11200 },
      { month: "Sep", amount: 14800 },
      { month: "Oct", amount: 18500 },
      { month: "Nov", amount: 22100 },
      { month: "Dec", amount: 15400 + liveDecSales },
    ];

    const catCounts = {};
    CATEGORIES.forEach((c) => {
      catCounts[c.name] = 0;
    });
    products.forEach((p) => {
      catCounts[p.category] = (catCounts[p.category] || 0) + (p.reviewsCount || 5);
    });
    orders.forEach((o) => {
      (o.items || []).forEach((it) => {
        catCounts[it.category] = (catCounts[it.category] || 0) + it.qty * 10;
      });
    });

    const topCategories = Object.entries(catCounts)
      .map(([name, score]) => ({ name, score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    const popularTutorials = tutorials.slice(0, 5).map((t, idx) => {
      const savedBoost = savedTutorials.some((s) => s.id === t.id) ? 35 : 0;
      return {
        title: t.title,
        level: t.level,
        views: Math.max(40, 160 - idx * 22 + savedBoost),
      };
    });

    return { monthlySales, topCategories, popularTutorials };
  }, [orders, products, tutorials, savedTutorials]);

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

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditForm({
      name: item.name,
      price: String(item.price),
      stock: String(item.stock ?? 10),
      category: item.category,
      description: item.description || "",
    });
  };

  const handleSaveEdit = (id) => {
    const numericPrice = Number(editForm.price);
    if (!editForm.name.trim() || !numericPrice || numericPrice <= 0) return;
    updateProduct(id, {
      name: editForm.name.trim(),
      price: Math.round(numericPrice),
      stock: Math.max(0, Number(editForm.stock) || 0),
      category: editForm.category,
      description: editForm.description.trim(),
    });
    setEditingId(null);
  };

  const handleAddTutorial = (e) => {
    e.preventDefault();
    if (!tutorialForm.title.trim()) return;

    const cleanSteps = builderSteps
      .filter((s) => s.title.trim() || s.instruction.trim())
      .map((s, idx) => ({
        title: s.title.trim() || `Step ${idx + 1}`,
        instruction: s.instruction.trim() || "Follow the stitch guide carefully.",
        image:
          s.image.trim() ||
          "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=600&q=80",
      }));

    const cleanTips = builderTips.map((t) => t.trim()).filter(Boolean);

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
      steps:
        cleanSteps.length > 0
          ? cleanSteps
          : [
              {
                title: "Prepare Yarn & Foundation",
                instruction:
                  "Start with a magic ring or foundation chain as guided.",
                image:
                  "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=600&q=80",
              },
            ],
      tips:
        cleanTips.length > 0
          ? cleanTips
          : ["Keep stitch tension even throughout the project."],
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
    setBuilderSteps([{ title: "", instruction: "", image: "" }]);
    setBuilderTips([""]);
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
  const maxSale = Math.max(...analyticsData.monthlySales.map((m) => m.amount), 1);
  const maxCatScore = Math.max(
    ...analyticsData.topCategories.map((c) => c.score),
    1
  );
  const maxTutViews = Math.max(
    ...analyticsData.popularTutorials.map((t) => t.views),
    1
  );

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
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
              Signed Up Users
            </p>
            <p className="mt-2 font-serif text-4xl font-bold text-[#11231e]">
              {registeredUsers.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              Requests & Inquiries
            </p>
            <p className="mt-2 font-serif text-4xl font-bold text-[#11231e]">
              {customRequests.length + inquiries.length}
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
            <BookOpen size={15} /> Tutorial Step Builder
          </button>
          <button
            onClick={() => setActiveTab("custom")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeTab === "custom"
                ? "bg-[#11231e] text-[#FDECE2]"
                : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
            }`}
          >
            <Sparkles size={15} /> Inquiries & Custom Requests (
            {customRequests.length + inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeTab === "analytics"
                ? "bg-[#11231e] text-[#FDECE2]"
                : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
            }`}
          >
            <BarChart3 size={15} /> Analytics
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              activeTab === "users"
                ? "bg-[#11231e] text-[#FDECE2]"
                : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
            }`}
          >
            <Users size={15} /> Users ({registeredUsers.length})
          </button>
        </div>

        {/* Tab 1: Products (Add + Edit + Delete) */}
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
              <div className="mt-4 max-h-[580px] space-y-3 overflow-y-auto pr-1">
                {products.map((item) => {
                  const isEditing = editingId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#E8CFC0] bg-white p-3.5"
                    >
                      <div className="flex items-center gap-3.5">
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
                          onClick={() =>
                            isEditing ? setEditingId(null) : startEditing(item)
                          }
                          className="rounded-full p-2 text-[#11231e] hover:bg-[#FDECE2]"
                          aria-label="Edit product"
                          title="Edit product"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => deleteProduct(item.id)}
                          className="rounded-full p-2 text-[#5C6B66] hover:bg-[#F5DFD2] hover:text-[#11231e]"
                          aria-label="Delete product"
                          title="Delete product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      {isEditing && (
                        <div className="mt-3 space-y-2.5 border-t border-[#E8CFC0] pt-3 text-xs">
                          <div className="grid gap-2 sm:grid-cols-3">
                            <input
                              type="text"
                              value={editForm.name}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  name: e.target.value,
                                })
                              }
                              placeholder="Product Name"
                              className="rounded-lg border border-[#E8CFC0] px-3 py-1.5 sm:col-span-3"
                            />
                            <input
                              type="number"
                              min="1"
                              value={editForm.price}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  price: e.target.value,
                                })
                              }
                              placeholder="Price (₹)"
                              className="rounded-lg border border-[#E8CFC0] px-3 py-1.5"
                            />
                            <input
                              type="number"
                              min="0"
                              value={editForm.stock}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  stock: e.target.value,
                                })
                              }
                              placeholder="Stock"
                              className="rounded-lg border border-[#E8CFC0] px-3 py-1.5"
                            />
                            <select
                              value={editForm.category}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  category: e.target.value,
                                })
                              }
                              className="rounded-lg border border-[#E8CFC0] px-2.5 py-1.5"
                            >
                              {CATEGORIES.map((c) => (
                                <option key={c.name} value={c.name}>
                                  {c.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <textarea
                            rows={2}
                            value={editForm.description}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                description: e.target.value,
                              })
                            }
                            placeholder="Description"
                            className="w-full rounded-lg border border-[#E8CFC0] px-3 py-1.5"
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="inline-flex items-center gap-1 rounded-full border border-[#E8CFC0] px-3.5 py-1.5 font-medium text-[#5C6B66]"
                            >
                              <X size={13} /> Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(item.id)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#11231e] px-4 py-1.5 font-semibold text-[#FDECE2]"
                            >
                              <Check size={13} /> Save Changes
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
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
                        {order.id} —{" "}
                        {order.shippingDetails?.fullName || "Customer"}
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
                        {it.qty}x{" "}
                        <strong className="text-[#11231e]">{it.name}</strong> (
                        {it.selectedColor})
                        {it.customNote ? ` — Custom: "${it.customNote}"` : ""}
                      </p>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Tutorial Step Builder */}
        {activeTab === "tutorials" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddTutorial}
              className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-6"
            >
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                Tutorial Step Builder
              </h2>
              <p className="mt-0.5 text-xs text-[#5C6B66]">
                Build a video + multi-step written crochet tutorial with maker
                tips.
              </p>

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

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={tutorialForm.yarnAndHook}
                    onChange={(e) =>
                      setTutorialForm({
                        ...tutorialForm,
                        yarnAndHook: e.target.value,
                      })
                    }
                    placeholder="Yarn & Hook (e.g. 4-ply cotton, 3.5 mm)"
                    className="rounded-xl border border-[#E8CFC0] bg-white px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none"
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
                    className="rounded-xl border border-[#E8CFC0] bg-white px-3.5 py-2 text-xs focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <textarea
                  rows={2}
                  value={tutorialForm.description}
                  onChange={(e) =>
                    setTutorialForm({
                      ...tutorialForm,
                      description: e.target.value,
                    })
                  }
                  placeholder="Short introduction & description..."
                  className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2 text-sm focus:border-[#11231e] focus:outline-none"
                />

                {/* Written Steps Builder */}
                <div className="rounded-2xl border border-[#E8CFC0] bg-[#FDECE2]/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                      Written Steps ({builderSteps.length})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setBuilderSteps((prev) => [
                          ...prev,
                          { title: "", instruction: "", image: "" },
                        ])
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-[#11231e] px-3 py-1 text-[11px] font-semibold text-[#FDECE2]"
                    >
                      <Plus size={12} /> Add Step
                    </button>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {builderSteps.map((step, idx) => (
                      <div
                        key={idx}
                        className="space-y-2 rounded-xl border border-[#E8CFC0] bg-white p-3 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#6F4E37]">
                            Step {idx + 1}
                          </span>
                          {builderSteps.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setBuilderSteps((prev) =>
                                  prev.filter((_, i) => i !== idx)
                                )
                              }
                              className="text-red-600 hover:underline"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => {
                            const next = [...builderSteps];
                            next[idx].title = e.target.value;
                            setBuilderSteps(next);
                          }}
                          placeholder="Step Title (e.g. Magic Ring & Base)"
                          className="w-full rounded-lg border border-[#E8CFC0] px-3 py-1.5"
                        />
                        <textarea
                          rows={2}
                          value={step.instruction}
                          onChange={(e) => {
                            const next = [...builderSteps];
                            next[idx].instruction = e.target.value;
                            setBuilderSteps(next);
                          }}
                          placeholder="Detailed stitch instructions..."
                          className="w-full rounded-lg border border-[#E8CFC0] px-3 py-1.5"
                        />
                        <input
                          type="url"
                          value={step.image}
                          onChange={(e) => {
                            const next = [...builderSteps];
                            next[idx].image = e.target.value;
                            setBuilderSteps(next);
                          }}
                          placeholder="Reference image URL (optional)"
                          className="w-full rounded-lg border border-[#E8CFC0] px-3 py-1.5"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tips Builder */}
                <div className="rounded-2xl border border-[#E8CFC0] bg-[#FDECE2]/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                      Maker Tips ({builderTips.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setBuilderTips((prev) => [...prev, ""])}
                      className="inline-flex items-center gap-1 rounded-full border border-[#11231e] bg-white px-3 py-1 text-[11px] font-semibold text-[#11231e]"
                    >
                      <Plus size={12} /> Add Tip
                    </button>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {builderTips.map((tip, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          type="text"
                          value={tip}
                          onChange={(e) => {
                            const next = [...builderTips];
                            next[idx] = e.target.value;
                            setBuilderTips(next);
                          }}
                          placeholder={`Tip ${idx + 1} (e.g. Use a stitch marker)`}
                          className="flex-1 rounded-lg border border-[#E8CFC0] bg-white px-3 py-1.5 text-xs"
                        />
                        {builderTips.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setBuilderTips((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="text-xs text-red-600"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#11231e] py-3 text-sm font-semibold text-[#FDECE2] hover:bg-[#2A3F38]"
                >
                  <PlusCircle size={16} /> Publish Tutorial
                </button>
              </div>
            </form>

            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-6">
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
                        {tut.level} • {tut.category} • {tut.duration} •{" "}
                        {tut.steps?.length || 0} steps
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

        {/* Tab 4: Customer Inquiries & Custom Requests */}
        {activeTab === "custom" && (
          <div className="mt-8">
            <div className="mb-6 flex flex-wrap gap-2">
              <button
                onClick={() => setRequestsSubTab("custom")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
                  requestsSubTab === "custom"
                    ? "bg-[#6F4E37] text-white"
                    : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
                }`}
              >
                <Sparkles size={13} /> Custom Design Requests (
                {customRequests.length})
              </button>
              <button
                onClick={() => setRequestsSubTab("inquiries")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
                  requestsSubTab === "inquiries"
                    ? "bg-[#6F4E37] text-white"
                    : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
                }`}
              >
                <MessageSquare size={13} /> Customer Inquiries (
                {inquiries.length})
              </button>
            </div>

            {requestsSubTab === "custom" ? (
              <div className="space-y-4">
                {customRequests.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-12 text-center">
                    <p className="font-serif text-2xl font-semibold text-[#11231e]">
                      No custom crochet requests yet
                    </p>
                    <p className="mt-1 text-sm text-[#5C6B66]">
                      Requests submitted from the Custom Order Builder will
                      appear here.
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
            ) : (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-12 text-center">
                    <p className="font-serif text-2xl font-semibold text-[#11231e]">
                      No customer inquiries yet
                    </p>
                    <p className="mt-1 text-sm text-[#5C6B66]">
                      Messages sent from the About Us contact form will appear
                      here.
                    </p>
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <AdminInquiryCard
                      key={inq.id}
                      inq={inq}
                      onReply={replyToInquiry}
                    />
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 5: Analytics Charts */}
        {activeTab === "analytics" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Monthly Sales Bar Chart */}
            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-6">
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                Monthly Sales (₹)
              </h2>
              <p className="text-xs text-[#5C6B66]">
                6-month revenue trend (December includes live checkout orders)
              </p>

              <div className="mt-6 flex h-56 items-end justify-between gap-3 border-b border-[#E8CFC0] pb-2">
                {analyticsData.monthlySales.map((m) => {
                  const pct = Math.round((m.amount / maxSale) * 100);
                  return (
                    <div
                      key={m.month}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <span className="text-[11px] font-semibold text-[#11231e]">
                        ₹{(m.amount / 1000).toFixed(1)}k
                      </span>
                      <div className="flex h-40 w-full items-end justify-center">
                        <div
                          style={{ height: `${Math.max(12, pct)}%` }}
                          className="w-full max-w-[42px] rounded-t-xl bg-[#11231e] transition-all duration-500 hover:bg-[#6F4E37]"
                        />
                      </div>
                      <span className="text-xs font-medium text-[#5C6B66]">
                        {m.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top-Selling Categories */}
            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-6">
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                Top-Selling Categories
              </h2>
              <p className="text-xs text-[#5C6B66]">
                Ranked by buyer demand & order volume
              </p>

              <div className="mt-6 space-y-4">
                {analyticsData.topCategories.map((cat) => {
                  const pct = Math.round((cat.score / maxCatScore) * 100);
                  return (
                    <div key={cat.name}>
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-[#11231e]">{cat.name}</span>
                        <span className="text-[#6F4E37]">{pct}% index</span>
                      </div>
                      <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#FDECE2]">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-[#6F4E37] transition-all duration-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Popular Tutorials */}
            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 lg:col-span-12">
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                Popular Crochet Tutorials
              </h2>
              <p className="text-xs text-[#5C6B66]">
                Learner engagement across video & written step guides
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                {analyticsData.popularTutorials.map((tut) => {
                  const pct = Math.round((tut.views / maxTutViews) * 100);
                  return (
                    <div
                      key={tut.title}
                      className="rounded-2xl border border-[#E8CFC0] bg-white p-4"
                    >
                      <span className="text-[11px] font-semibold uppercase text-[#6F4E37]">
                        {tut.level}
                      </span>
                      <p className="mt-1 line-clamp-2 font-serif text-lg font-bold text-[#11231e]">
                        {tut.title}
                      </p>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#FDECE2]">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-[#11231e]"
                        />
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-[#5C6B66]">
                        {tut.views} learners
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        {/* Tab 6: Signed Up Users */}
        {activeTab === "users" && (
          <div className="mt-8 rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6">
            <h2 className="font-serif text-2xl font-bold text-[#11231e]">
              Signed Up Users ({registeredUsers.length})
            </h2>
            <p className="mt-0.5 text-xs text-[#5C6B66]">
              Customers who have registered an account on YarnBloom
            </p>

            {registeredUsers.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-[#E8CFC0] bg-white p-10 text-center">
                <p className="font-serif text-xl font-semibold text-[#11231e]">
                  No signed up users yet
                </p>
                <p className="mt-1 text-xs text-[#5C6B66]">
                  Users who register on the Account page will appear here.
                </p>
              </div>
            ) : (
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {registeredUsers.map((u, idx) => (
                  <div
                    key={`${u.email}-${idx}`}
                    className="flex items-center justify-between rounded-2xl border border-[#E8CFC0] bg-white p-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-serif text-xl font-semibold text-[#11231e]">
                        {u.name}
                      </p>
                      <p className="truncate text-xs text-[#5C6B66]">
                        {u.email}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#FDECE2] px-3 py-1 text-[11px] font-semibold text-[#6F4E37]">
                      Joined {u.joined || "2026"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
