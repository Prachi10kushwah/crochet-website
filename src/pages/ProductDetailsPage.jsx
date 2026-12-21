import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Store,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import ImageWithFallback from "../components/ImageWithFallback";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, wishlist, toggleWishlist, addToCart, user, addProductReview } =
    useStore();

  const product = products.find((p) => p.id === id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] || "Classic Cream"
  );
  const [customNote, setCustomNote] = useState("");
  const [qty, setQty] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="font-serif text-4xl font-bold text-[#11231e]">
          Product Not Found
        </h1>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-[#11231e] px-6 py-3 text-sm font-medium text-[#FDECE2]"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.some((w) => w.id === product.id);
  const images =
    product.images && product.images.length > 0 ? product.images : [""];
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleAdd = () => {
    addToCart(product, { qty, selectedColor, customNote });
  };

  const handleBuyNow = () => {
    addToCart(product, { qty, selectedColor, customNote });
    navigate("/cart");
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addProductReview(product.id, {
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewComment("");
    setReviewRating(5);
  };

  return (
    <div className="bg-[#FDECE2] py-10">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5C6B66] hover:text-[#11231e]"
        >
          <ArrowLeft size={16} /> Back to Shop
        </Link>

        {/* Main Product Section */}
        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3]">
              <ImageWithFallback
                src={images[selectedImage] || images[0]}
                alt={product.name}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${
                      selectedImage === idx
                        ? "border-[#11231e]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-medium text-[#6F4E37]">
              <span className="rounded-full bg-[#FFF8F3] px-3 py-1">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[#11231e]">
                <Star size={14} className="fill-[#D99B82] text-[#D99B82]" />
                {product.rating} ({product.reviewsCount || 12} reviews)
              </span>
            </div>

            <h1 className="mt-3 font-serif text-4xl font-bold text-[#11231e] sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-semibold text-[#11231e]">
              ₹{product.price}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#5C6B66] sm:text-base">
              {product.description}
            </p>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                  Available Colors:{" "}
                  <span className="font-normal text-[#6F4E37]">
                    {selectedColor}
                  </span>
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                        selectedColor === color
                          ? "bg-[#11231e] text-[#FDECE2]"
                          : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customization */}
            <div className="mt-6 rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-4">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                Customize This Item (Optional)
              </label>
              <p className="mt-0.5 text-xs text-[#5C6B66]">
                Request custom yarn colors, size adjustments, initials, or gift wrapping.
              </p>
              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="e.g. Add initials 'P', pastel blue shade, or gift note..."
                className="mt-2.5 w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm text-[#11231e] focus:border-[#11231e] focus:outline-none"
              />
            </div>

            {/* Quantity & Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#E8CFC0] bg-[#FFF8F3] px-4 py-2">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span className="min-w-[1.5rem] text-center text-sm font-semibold">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#11231e] bg-[#FFF8F3] px-6 py-3 text-sm font-semibold text-[#11231e] transition hover:bg-[#11231e] hover:text-[#FDECE2]"
              >
                <ShoppingBag size={16} />
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-[#11231e] px-6 py-3 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
              >
                Buy Now
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className="rounded-full border border-[#E8CFC0] bg-[#FFF8F3] p-3 text-[#11231e]"
                aria-label="Wishlist"
              >
                <Heart
                  size={18}
                  className={isWishlisted ? "fill-[#D99B82] text-[#D99B82]" : ""}
                />
              </button>
            </div>

            {/* Seller Information */}
            <div className="mt-8 rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDECE2] text-[#11231e]">
                    <Store size={20} />
                  </div>
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#11231e]">
                      {product.seller?.name || "YarnBloom Creator"}
                    </p>
                    <p className="inline-flex items-center gap-1 text-xs text-[#5C6B66]">
                      <MapPin size={12} />
                      {product.seller?.location || "India"} •{" "}
                      {product.seller?.sales || 25}+ handmade orders
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#FDECE2] px-3 py-1 text-xs font-semibold text-[#11231e]">
                  ★ {product.seller?.rating || 4.9}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="mt-16 border-t border-[#E8CFC0] pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-3xl font-bold text-[#11231e]">
              Customer Reviews ({product.reviewsCount || product.reviews?.length || 0})
            </h2>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            {/* Write a Review Form */}
            <div className="lg:col-span-5">
              {user ? (
                <form
                  onSubmit={handleReviewSubmit}
                  className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-6"
                >
                  <h3 className="font-serif text-2xl font-bold text-[#11231e]">
                    Write a Review
                  </h3>
                  <p className="mt-1 text-xs text-[#5C6B66]">
                    Posting as <strong className="text-[#11231e]">{user.name}</strong>
                  </p>

                  <div className="mt-4">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                      Your Rating
                    </label>
                    <div className="mt-2 flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          aria-label={`Rate ${star} stars`}
                          className="p-0.5 transition hover:scale-110"
                        >
                          <Star
                            size={22}
                            className={
                              star <= reviewRating
                                ? "fill-[#D99B82] text-[#D99B82]"
                                : "text-[#E8CFC0]"
                            }
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-xs font-medium text-[#5C6B66]">
                        {reviewRating} / 5
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                      Your Review *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share how you liked the yarn quality, stitching, or packaging..."
                      className="mt-2 w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm text-[#11231e] focus:border-[#11231e] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-4 w-full rounded-full bg-[#11231e] py-2.5 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
                  >
                    Submit Review
                  </button>
                </form>
              ) : (
                <div className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-6">
                  <h3 className="font-serif text-2xl font-bold text-[#11231e]">
                    Bought this piece?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C6B66]">
                    Please log in to share your rating and review with the
                    YarnBloom community.
                  </p>
                  <Link
                    to="/account"
                    className="mt-4 inline-block rounded-full bg-[#11231e] px-6 py-2.5 text-xs font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
                  >
                    Login to Write a Review
                  </Link>
                </div>
              )}
            </div>

            {/* Reviews List */}
            <div className="lg:col-span-7">
              {product.reviews?.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {product.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#11231e]">
                          {rev.author}
                        </span>
                        <span className="text-xs text-[#5C6B66]">{rev.date}</span>
                      </div>
                      <div className="mt-1 flex gap-1 text-[#D99B82]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            size={13}
                            className="fill-[#D99B82]"
                          />
                        ))}
                      </div>
                      <p className="mt-2.5 text-sm text-[#5C6B66]">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-8 text-center">
                  <p className="text-sm text-[#5C6B66]">
                    Handmade to order with love — be the first to review this
                    piece!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-[#E8CFC0] pt-12">
            <h2 className="font-serif text-3xl font-bold text-[#11231e]">
              You May Also Love
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailsPage;
