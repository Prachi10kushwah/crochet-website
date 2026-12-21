import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import logo from "../assets/logo.png";

const Navbar = () => {
  const { cartCount, wishlist, user, setIsCartDrawerOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/shop" },
    { label: "Custom Order", to: "/custom-order" },
    { label: "Learn", to: "/learn" },
    { label: "About Us", to: "/about" },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    navigate(`/shop?q=${encodeURIComponent(searchText.trim())}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8CFC0] bg-[#FDECE2]/95 backdrop-blur-md">
      {/* Top Announcement Strip */}
      <div className="bg-[#e6de86] px-4 py-2 text-center text-xs tracking-wide text-[#0e0e0e] sm:text-sm">
        Free shipping on handmade crochet orders above ₹999 • Shop & Learn with YarnBloom
      </div>

      <div className="flex h-16 w-full items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <Link to="/" className="flex h-full items-center">
          <img
            src={logo}
            alt="YarnBloom"
            className="h-24 w-auto origin-left scale-110 object-contain sm:h-28"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-base font-medium transition ${
                  isActive
                    ? "border-b-2 border-[#11231e] pb-0.5 text-[#11231e]"
                    : "text-[#5C6B66] hover:text-[#11231e]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            className="rounded-full p-2.5 text-[#11231e] transition hover:bg-[#F5DFD2]"
            aria-label="Search"
          >
            <Search size={22} />
          </button>

          <Link
            to="/account?tab=wishlist"
            className="relative rounded-full p-2.5 text-[#11231e] transition hover:bg-[#F5DFD2]"
            aria-label="Wishlist"
          >
            <Heart size={22} />
            {wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#6F4E37] px-1 text-[10px] font-semibold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative rounded-full p-2.5 text-[#11231e] transition hover:bg-[#F5DFD2]"
            aria-label="Cart"
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#11231e] px-1 text-[10px] font-semibold text-[#FDECE2]">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            to="/account"
            className="inline-flex items-center gap-2 rounded-full border border-[#11231e]/20 bg-[#FFF8F3] px-4 py-2 text-sm font-medium text-[#11231e] transition hover:border-[#11231e]"
            aria-label="User Account"
          >
            <User size={18} />
            <span className="hidden sm:inline">
              {user ? user.name.split(" ")[0] : "Account"}
            </span>
          </Link>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg p-1.5 text-[#11231e] hover:bg-[#F5DFD2] md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E8CFC0] bg-[#FFF8F3] px-5 py-3">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search crochet flowers, tote bags, plushies..."
              autoFocus
              className="w-full rounded-full border border-[#E8CFC0] bg-white px-4 py-2 text-sm text-[#11231e] focus:border-[#11231e] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#11231e] px-5 py-2 text-sm font-medium text-[#FDECE2] hover:bg-[#2A3F38]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#E8CFC0] bg-[#FFF8F3] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-[#11231e] text-[#FDECE2]"
                      : "text-[#11231e] hover:bg-[#F5DFD2]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
