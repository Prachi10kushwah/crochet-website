import React from "react";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";

const WishlistDrawer = ({
  isOpen,
  onClose,
  wishlist,
  onRemove,
  onMoveToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#fffaf5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#eadfd5] px-6 py-4">
          <div className="flex items-center gap-2">
            <Heart size={20} className="text-[#c47f87]" />
            <h3 className="text-lg font-semibold text-[#5c4638]">
              Saved Wishlist
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-[#5c4638] hover:bg-[#f4e5df]"
            aria-label="Close wishlist"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {wishlist.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="text-5xl">💝</div>
              <p className="mt-4 text-base font-medium text-[#5c4638]">
                No saved items yet
              </p>
              <p className="mt-1 text-sm text-[#806b5d]">
                Tap the heart icon on any crochet piece to save it here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-2xl border border-[#eadfd5] bg-white p-3.5"
                >
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-3xl ${
                      item.bgTone || "bg-[#f4e5df]"
                    }`}
                  >
                    {item.emoji || "🧶"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#5c4638]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#806b5d]">₹{item.price}</p>
                    <button
                      onClick={() => onMoveToCart(item)}
                      className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#c47f87] px-3 py-1 text-xs font-medium text-white hover:bg-[#b56f77]"
                    >
                      <ShoppingBag size={12} />
                      Move to Bag
                    </button>
                  </div>

                  <button
                    onClick={() => onRemove(item)}
                    className="rounded-full p-1.5 text-[#806b5d] hover:bg-[#f4e5df] hover:text-[#c47f87]"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistDrawer;
