import React, { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { CATEGORIES } from "../data/crochetData";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

const ShopPage = () => {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [maxPrice, setMaxPrice] = useState(3500);
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    const catParam = searchParams.get("category");
    const qParam = searchParams.get("q");
    if (catParam) setSelectedCategory(catParam);
    if (qParam !== null) setSearchQuery(qParam);
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === "All") next.delete("category");
    else next.set("category", cat);
    setSearchParams(next);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesPrice = item.price <= maxPrice;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.seller?.name || "").toLowerCase().includes(q);
      return matchesCat && matchesPrice && matchesQuery;
    });

    if (sortBy === "newest") {
      list = [...list].sort((a, b) =>
        (b.createdAt || "").localeCompare(a.createdAt || "")
      );
    } else if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
      );
    }

    return list;
  }, [products, selectedCategory, searchQuery, maxPrice, sortBy]);

  return (
    <div className="min-h-screen bg-[#FDECE2] py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E8CFC0] pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
              YarnBloom Marketplace
            </p>
            <h1 className="mt-1 font-serif text-4xl font-bold text-[#11231e] sm:text-5xl">
              Shop Handmade Crochet
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#5C6B66]">
              Browse unique, small-batch crochet pieces made by independent
              creators across India.
            </p>
          </div>
          <Link
            to="/custom-order"
            className="inline-flex items-center gap-2 rounded-full bg-[#11231e] px-5 py-2.5 text-xs font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
          >
            <Sparkles size={14} /> Request Custom Design
          </Link>
        </div>

        {/* Filters Bar */}
        <div className="mt-8 grid gap-4 rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-5">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C6B66]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, sellers, categories..."
              className="w-full rounded-full border border-[#E8CFC0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#11231e] focus:border-[#11231e] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 lg:col-span-4">
            <SlidersHorizontal size={16} className="shrink-0 text-[#6F4E37]" />
            <div className="flex-1">
              <div className="flex justify-between text-xs text-[#5C6B66]">
                <span>Max Price</span>
                <span className="font-semibold text-[#11231e]">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min="250"
                max="3500"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#11231e]"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="w-full rounded-full border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm text-[#11231e] focus:border-[#11231e] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => handleCategoryChange("All")}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              selectedCategory === "All"
                ? "bg-[#11231e] text-[#FDECE2]"
                : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e] hover:border-[#11231e]"
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryChange(cat.name)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat.name
                  ? "bg-[#11231e] text-[#FDECE2]"
                  : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e] hover:border-[#11231e]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="mt-6 text-xs font-medium text-[#5C6B66]">
          Showing {filteredProducts.length} handmade{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </p>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-[#11231e]">
              No matching crochet pieces found
            </p>
            <button
              onClick={() => {
                handleCategoryChange("All");
                setSearchQuery("");
                setMaxPrice(3500);
              }}
              className="mt-4 rounded-full bg-[#11231e] px-6 py-2 text-xs font-medium text-[#FDECE2]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
