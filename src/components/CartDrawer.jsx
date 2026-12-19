import React from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import ImageWithFallback from "./ImageWithFallback";

const CartDrawer = () => {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQty,
    removeFromCart,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={() => setIsCartDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FFF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E8CFC0] px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#11231e]" />
            <h3 className="font-serif text-2xl font-semibold text-[#11231e]">
              Shopping Bag
            </h3>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            className="rounded-full p-1.5 text-[#11231e] hover:bg-[#F5DFD2]"
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="text-5xl">🧶</div>
              <p className="mt-4 font-serif text-2xl font-semibold text-[#11231e]">
                Your bag is empty
              </p>
              <p className="mt-1 text-sm text-[#5C6B66]">
                Explore handmade crochet pieces to fill your bag.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartDrawerOpen(false)}
                className="mt-5 rounded-full bg-[#11231e] px-6 py-2.5 text-sm font-medium text-[#FDECE2]"
              >
                Explore Shop
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-3.5 rounded-2xl border border-[#E8CFC0] bg-white p-3.5"
                >
                  <ImageWithFallback
                    src={item.images?.[0]}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#11231e]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#5C6B66]">
                      {item.selectedColor} • ₹{item.price}
                    </p>
                    {item.customNote && (
                      <p className="mt-0.5 truncate text-[11px] text-[#6F4E37]">
                        Note: {item.customNote}
                      </p>
                    )}

                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        onClick={() => updateCartQty(item.cartKey, item.qty - 1)}
                        className="rounded-full border border-[#E8CFC0] p-1 text-[#11231e] hover:bg-[#F5DFD2]"
                        aria-label="Decrease"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="min-w-[1.25rem] text-center text-xs font-semibold">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateCartQty(item.cartKey, item.qty + 1)}
                        className="rounded-full border border-[#E8CFC0] p-1 text-[#11231e] hover:bg-[#F5DFD2]"
                        aria-label="Increase"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.cartKey)}
                    className="self-start rounded-full p-1.5 text-[#5C6B66] hover:bg-[#F5DFD2] hover:text-[#11231e]"
                    aria-label="Remove item"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#E8CFC0] bg-white p-6">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C6B66]">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#5C6B66]">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#E8CFC0] pt-2 text-base font-semibold text-[#11231e]">
                <span>Total</span>
                <span>₹{subtotal + shipping}</span>
              </div>
            </div>

            <Link
              to="/cart"
              onClick={() => setIsCartDrawerOpen(false)}
              className="mt-4 block w-full rounded-full bg-[#11231e] py-3 text-center text-sm font-medium text-[#FDECE2] transition hover:bg-[#2A3F38]"
            >
              View Cart & Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
