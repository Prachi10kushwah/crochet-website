import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { StoreProvider, useStore } from "./context/StoreContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import LearnPage from "./pages/LearnPage";
import AccountPage from "./pages/AccountPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import AdminPage from "./pages/AdminPage";
import CustomOrderPage from "./pages/CustomOrderPage";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppShell = () => {
  const { toast } = useStore();

  return (
    <div className="flex min-h-screen flex-col bg-[#FDECE2] text-[#11231e]">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/custom-order" element={<CustomOrderPage />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full bg-[#11231e] px-5 py-2.5 text-xs font-medium text-[#FDECE2] shadow-lg sm:text-sm">
          {toast}
        </div>
      )}
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
