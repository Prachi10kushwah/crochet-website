import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShopSection from "./components/ShopSection";
import LearnSection from "./components/LearnSection";
import SellSection from "./components/SellSection";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import AuthModal from "./components/AuthModal";
import Footer from "./components/Footer";
import { INITIAL_PRODUCTS } from "./data/mockData";

const loadSaved = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [sellerProducts, setSellerProducts] = useState(() =>
    loadSaved("yb_seller_products", [])
  );
  const [cart, setCart] = useState(() => loadSaved("yb_cart", []));
  const [wishlist, setWishlist] = useState(() => loadSaved("yb_wishlist", []));
  const [user, setUser] = useState(() => loadSaved("yb_user", null));

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("yb_seller_products", JSON.stringify(sellerProducts));
  }, [sellerProducts]);

  useEffect(() => {
    localStorage.setItem("yb_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("yb_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("yb_user", JSON.stringify(user));
  }, [user]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? "" : prev));
    }, 2400);
  };

  const allProducts = [...sellerProducts, ...INITIAL_PRODUCTS];

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added "${product.title}" to your bag`);
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
    );
  };

  const handleRemoveCartItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`Removed "${product.title}" from wishlist`);
        return prev.filter((item) => item.id !== product.id);
      }
      showToast(`Saved "${product.title}" to wishlist`);
      return [...prev, product];
    });
  };

  const handleMoveWishlistToCart = (product) => {
    handleAddToCart(product);
    setWishlist((prev) => prev.filter((item) => item.id !== product.id));
  };

  const handleAddSellerProduct = (newProduct) => {
    setSellerProducts((prev) => [newProduct, ...prev]);
    showToast(`Listed "${newProduct.title}" in the Shop!`);
  };

  const handleRemoveSellerProduct = (id) => {
    setSellerProducts((prev) => prev.filter((item) => item.id !== id));
    showToast("Listing removed");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-[#fffaf5] text-[#5c4638]">
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        user={user}
        onLogout={() => {
          setUser(null);
          showToast("Logged out");
        }}
      />

      <main>
        <Hero />
        <ShopSection
          products={allProducts}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />
        <LearnSection />
        <SellSection
          user={user}
          sellerProducts={sellerProducts}
          onAddProduct={handleAddSellerProduct}
          onRemoveProduct={handleRemoveSellerProduct}
        />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemove={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={(u) => {
          setUser(u);
          showToast(`Welcome, ${u.name}!`);
        }}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full bg-[#5c4638] px-5 py-2.5 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
