import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useStore } from "../context/StoreContext";
import ImageWithFallback from "./ImageWithFallback";

const ProductCard = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5DFD2]">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <ImageWithFallback
            src={product.images?.[0]}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        <span className="absolute left-3 top-3 rounded-full bg-[#11231e]/90 px-3 py-1 text-[11px] font-medium tracking-wide text-[#FDECE2]">
          Customizable
        </span>

        <button
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF8F3]/95 text-[#11231e] shadow-sm transition hover:scale-105 hover:bg-white"
        >
          <Heart
            size={17}
            className={isWishlisted ? "fill-[#D99B82] text-[#D99B82]" : ""}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5C6B66]">
          <span className="truncate">{product.category}</span>
          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#11231e]">
            <Star size={12} className="fill-[#D99B82] text-[#D99B82]" />
            {product.rating}
          </span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-1.5 line-clamp-2 font-serif text-xl font-semibold leading-snug text-[#11231e] transition group-hover:text-[#6F4E37]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 text-xs text-[#5C6B66]">
          by {product.seller?.name || "YarnBloom Maker"}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-base font-semibold text-[#11231e] sm:text-lg">
            ₹{product.price}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#11231e] px-4 py-2 text-xs font-medium text-[#FDECE2] transition hover:bg-[#2A3F38]"
          >
            <ShoppingBag size={14} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
