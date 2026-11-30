import React, { useState } from "react";
import { Rose, ShoppingBag, Heart, Menu, X, User } from "lucide-react";

const Navbar = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAuth,
  user,
  onLogout,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Shop", href: "#shop" },
    { label: "Learn", href: "#learn" },
    { label: "Sell", href: "#sell" },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-[#eadfd5] bg-[#fffaf5]/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        {/* ---------------- Logo ----------------- */}
        <a href="#home" className="flex items-center gap-2">
          <Rose size={28} strokeWidth={1.8} className="text-[#c47f87]" />
          <span className="text-2xl font-semibold tracking-wide text-[#5c4638]">
            YarnBloom
          </span>
        </a>

        {/* --------------- Navigation Links ------------ */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-base font-medium text-[#5c4638] transition hover:text-[#c47f87]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* ------------------- Actions ---------------------- */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onOpenWishlist}
            className="relative rounded-full p-2 text-[#5c4638] transition hover:bg-[#f4e5df] hover:text-[#c47f87]"
            aria-label="Wishlist"
          >
            <Heart size={21} strokeWidth={1.8} />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#c47f87] px-1 text-[10px] font-semibold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenCart}
            className="relative rounded-full p-2 text-[#5c4638] transition hover:bg-[#f4e5df] hover:text-[#c47f87]"
            aria-label="Shopping bag"
          >
            <ShoppingBag size={21} strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#5c4638] px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#eadfd5] bg-[#f4e5df]/70 px-3.5 py-1.5 text-sm font-medium text-[#5c4638]">
                <User size={15} />
                {user.name}
              </span>
              <button
                onClick={onLogout}
                className="text-xs font-medium text-[#806b5d] underline-offset-2 hover:text-[#c47f87] hover:underline"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="hidden rounded-full bg-[#c47f87] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#b56f77] sm:inline-flex"
            >
              Login
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg p-1.5 text-[#5c4638] hover:bg-[#f4e5df] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#eadfd5] bg-[#fffaf5] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-base font-medium text-[#5c4638] hover:bg-[#f4e5df]"
              >
                {link.label}
              </a>
            ))}
            {user ? (
              <div className="mt-2 flex items-center justify-between border-t border-[#eadfd5] pt-3">
                <span className="text-sm font-medium text-[#5c4638]">
                  Hi, {user.name}
                </span>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileOpen(false);
                  }}
                  className="text-sm font-medium text-[#c47f87]"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileOpen(false);
                }}
                className="mt-2 w-full rounded-full bg-[#c47f87] px-5 py-2.5 text-sm font-medium text-white"
              >
                Login / Sign Up
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
