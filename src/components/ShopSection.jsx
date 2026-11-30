import React, { useMemo, useState } from "react";
import { Heart, Search, ShoppingBag, Star, X } from "lucide-react";

const CATEGORIES = [
  "All",
  "Bags",
  "Plushies",
  "Apparel",
  "Home Decor",
  "Accessories",
];

const ShopSection = ({ products, wishlist, onToggleWishlist, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = products.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.seller.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <section id="shop" className="border-t border-[#eadfd5] bg-[#fffaf5] py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c47f87]">
              Curated Marketplace
            </p>
            <h2 className="mt-1 text-3xl font-semibold text-[#5c4638] sm:text-4xl">
              Shop Handmade Crochet
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#806b5d] sm:text-base">
              Every piece is crafted loop-by-loop by independent crochet artists.
            </p>
          </div>

          {/* Search & Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#806b5d]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bags, plushies..."
                className="w-56 rounded-full border border-[#eadfd5] bg-white py-2 pl-9 pr-4 text-sm text-[#5c4638] placeholder-[#a08b7d] focus:border-[#c47f87] focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-[#eadfd5] bg-white px-4 py-2 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-7 flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#c47f87] text-white"
                    : "border border-[#eadfd5] bg-white text-[#5c4638] hover:border-[#c47f87] hover:bg-[#f4e5df]/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#eadfd5] bg-white p-12 text-center">
            <p className="text-lg font-medium text-[#5c4638]">
              No crochet pieces match your search.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-3 text-sm font-medium text-[#c47f87] underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.some((w) => w.id === product.id);
              return (
                <div
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#eadfd5] bg-white transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Visual Banner */}
                  <div
                    onClick={() => setQuickViewProduct(product)}
                    className={`relative flex h-52 cursor-pointer items-center justify-center ${
                      product.bgTone || "bg-[#f4e5df]"
                    }`}
                  >
                    <span className="text-7xl transition duration-300 group-hover:scale-110">
                      {product.emoji || "🧶"}
                    </span>

                    {product.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#fffaf5]/95 px-3 py-1 text-xs font-semibold text-[#5c4638] shadow-sm">
                        {product.badge}
                      </span>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      aria-label="Toggle wishlist"
                      className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#5c4638] shadow-sm transition hover:scale-105 hover:text-[#c47f87]"
                    >
                      <Heart
                        size={18}
                        className={
                          isWishlisted ? "fill-[#c47f87] text-[#c47f87]" : ""
                        }
                      />
                    </button>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-xs text-[#806b5d]">
                      <span>{product.category}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#5c4638]">
                        <Star
                          size={13}
                          className="fill-[#e6a15c] text-[#e6a15c]"
                        />
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    <h3
                      onClick={() => setQuickViewProduct(product)}
                      className="mt-1.5 cursor-pointer text-lg font-semibold text-[#5c4638] hover:text-[#c47f87]"
                    >
                      {product.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#806b5d]">
                      by <span className="font-medium">{product.seller}</span>
                    </p>

                    <p className="mt-2.5 line-clamp-2 text-sm text-[#806b5d]">
                      {product.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="text-xl font-semibold text-[#5c4638]">
                        ₹{product.price}
                      </span>

                      <button
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#c47f87] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#b56f77]"
                      >
                        <ShoppingBag size={15} />
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#eadfd5] bg-[#fffaf5] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-[#5c4638] hover:text-[#c47f87]"
              aria-label="Close quick view"
            >
              <X size={18} />
            </button>

            <div
              className={`flex h-56 items-center justify-center ${
                quickViewProduct.bgTone || "bg-[#f4e5df]"
              }`}
            >
              <span className="text-8xl">{quickViewProduct.emoji || "🧶"}</span>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-[#806b5d]">
                <span className="rounded-full bg-[#f4e5df] px-3 py-1 font-medium text-[#5c4638]">
                  {quickViewProduct.category}
                </span>
                <span>by {quickViewProduct.seller}</span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold text-[#5c4638]">
                {quickViewProduct.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#806b5d]">
                {quickViewProduct.description}
              </p>

              <p className="mt-3 text-xs font-medium text-[#5c4638]">
                Material: <span className="text-[#806b5d]">{quickViewProduct.material}</span>
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#eadfd5] pt-4">
                <span className="text-2xl font-semibold text-[#5c4638]">
                  ₹{quickViewProduct.price}
                </span>
                <button
                  onClick={() => {
                    onAddToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#c47f87] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#b56f77]"
                >
                  <ShoppingBag size={16} />
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ShopSection;
