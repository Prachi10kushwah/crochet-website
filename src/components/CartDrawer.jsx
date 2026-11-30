import React, { useState } from "react";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

const CartDrawer = ({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#fffaf5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#eadfd5] px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#c47f87]" />
            <h3 className="text-lg font-semibold text-[#5c4638]">
              Your Shopping Bag
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="rounded-full p-1.5 text-[#5c4638] hover:bg-[#f4e5df]"
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {orderPlaced ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 size={52} className="text-emerald-600" />
              <h4 className="mt-4 text-xl font-semibold text-[#5c4638]">
                Order Confirmed!
              </h4>
              <p className="mt-2 text-sm text-[#806b5d]">
                Thank you for supporting handmade crochet artists on YarnBloom.
              </p>
              <button
                onClick={handleClose}
                className="mt-6 rounded-full bg-[#c47f87] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#b56f77]"
              >
                Continue Exploring
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="text-5xl">🧶</div>
              <p className="mt-4 text-base font-medium text-[#5c4638]">
                Your bag is empty
              </p>
              <p className="mt-1 text-sm text-[#806b5d]">
                Add cozy handmade pieces from the Shop!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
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

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        className="rounded-full border border-[#eadfd5] p-1 text-[#5c4638] hover:bg-[#f4e5df]"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="min-w-[1.25rem] text-center text-xs font-semibold text-[#5c4638]">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        className="rounded-full border border-[#eadfd5] p-1 text-[#5c4638] hover:bg-[#f4e5df]"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="rounded-full p-1.5 text-[#806b5d] hover:bg-[#f4e5df] hover:text-[#c47f87]"
                    aria-label="Remove from bag"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && !orderPlaced && (
          <div className="border-t border-[#eadfd5] bg-white p-6">
            <div className="flex items-center justify-between text-sm text-[#806b5d]">
              <span>Subtotal</span>
              <span className="text-lg font-semibold text-[#5c4638]">
                ₹{subtotal}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#806b5d]">
              Free shipping on handmade orders above ₹999.
            </p>
            <button
              onClick={handleCheckout}
              className="mt-4 w-full rounded-full bg-[#c47f87] py-3 text-sm font-medium text-white transition hover:bg-[#b56f77]"
            >
              Checkout • ₹{subtotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
