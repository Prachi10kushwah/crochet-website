import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_PRODUCTS, TUTORIALS } from "../data/crochetData";

const StoreContext = createContext(null);

const readLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState(() =>
    readLS("yb_products_v3", INITIAL_PRODUCTS)
  );
  const [tutorials, setTutorials] = useState(() =>
    readLS("yb_tutorials_v3", TUTORIALS)
  );
  const [cart, setCart] = useState(() => readLS("yb_cart_v2", []));
  const [wishlist, setWishlist] = useState(() => readLS("yb_wishlist_v2", []));
  const [savedTutorials, setSavedTutorials] = useState(() =>
    readLS("yb_saved_tutorials_v2", [])
  );
  const [orders, setOrders] = useState(() => readLS("yb_orders_v2", []));
  const [customRequests, setCustomRequests] = useState(() =>
    readLS("yb_custom_requests_v1", [])
  );
  const [inquiries, setInquiries] = useState(() =>
    readLS("yb_inquiries_v1", [])
  );
  const [user, setUser] = useState(() => readLS("yb_user_v2", null));
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const savedList = readLS("yb_registered_users_v1", []);
    const activeUser = readLS("yb_user_v2", null);
    if (
      activeUser?.email &&
      !savedList.some(
        (u) => u.email.toLowerCase() === activeUser.email.toLowerCase()
      )
    ) {
      return [
        {
          name: activeUser.name || activeUser.email.split("@")[0],
          email: activeUser.email.toLowerCase(),
          joined: activeUser.joined || "2026",
        },
        ...savedList,
      ];
    }
    return savedList;
  });
  const [isAdmin, setIsAdmin] = useState(() =>
    readLS("yb_admin_auth_v1", false)
  );
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("yb_products_v3", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("yb_tutorials_v3", JSON.stringify(tutorials));
  }, [tutorials]);

  useEffect(() => {
    localStorage.setItem("yb_cart_v2", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("yb_wishlist_v2", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(
      "yb_saved_tutorials_v2",
      JSON.stringify(savedTutorials)
    );
  }, [savedTutorials]);

  useEffect(() => {
    localStorage.setItem("yb_orders_v2", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(
      "yb_custom_requests_v1",
      JSON.stringify(customRequests)
    );
  }, [customRequests]);

  useEffect(() => {
    localStorage.setItem("yb_inquiries_v1", JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem("yb_user_v2", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(
      "yb_registered_users_v1",
      JSON.stringify(registeredUsers)
    );
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem("yb_admin_auth_v1", JSON.stringify(isAdmin));
  }, [isAdmin]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? "" : prev));
    }, 2600);
  };

  const signupUser = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = registeredUsers.some(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    if (exists) {
      return {
        ok: false,
        error: "An account with this email already exists. Please Login.",
      };
    }
    const newUser = {
      name: name.trim(),
      email: normalizedEmail,
      password,
      joined: new Date().toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      }),
    };
    setRegisteredUsers((prev) => [...prev, newUser]);
    setIsAdmin(false);
    setUser({ name: newUser.name, email: newUser.email, joined: newUser.joined });
    showToast(`Account created! Welcome, ${newUser.name}!`);
    return { ok: true };
  };

  const loginUser = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = registeredUsers.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    if (!matched) {
      return {
        ok: false,
        error: "No account found with this email. Please Sign Up first.",
      };
    }
    if (matched.password !== password) {
      return {
        ok: false,
        error: "Incorrect password. Please try again.",
      };
    }
    setIsAdmin(false);
    setUser({ name: matched.name, email: matched.email, joined: matched.joined });
    showToast(`Welcome back, ${matched.name}!`);
    return { ok: true };
  };

  const loginAdmin = (adminId, password) => {
    if (adminId.trim() === "Prachi Kushwah" && password === "Prakash@19") {
      setUser(null);
      setIsAdmin(true);
      showToast("Welcome back, Admin Prachi Kushwah!");
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    showToast("Admin logged out");
  };

  const addProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`"${newProduct.name}" added to Shop!`);
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast("Product removed from Shop");
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    showToast("Product updated successfully!");
  };

  const addProductReview = (productId, { rating, comment }) => {
    if (!user) return;
    const newReview = {
      id: `rev-${Date.now()}`,
      author: user.name,
      rating,
      comment: comment.trim(),
      date: "Just now",
    };

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const updatedReviews = [newReview, ...(p.reviews || [])];
        const nextCount = (p.reviewsCount || 0) + 1;
        const prevTotal = (p.rating || 5) * (p.reviewsCount || 0);
        const nextAvg = Number(((prevTotal + rating) / nextCount).toFixed(1));
        return {
          ...p,
          reviews: updatedReviews,
          reviewsCount: nextCount,
          rating: nextAvg,
        };
      })
    );
    showToast("Thank you for your review!");
  };

  const addTutorial = (newTutorial) => {
    setTutorials((prev) => [newTutorial, ...prev]);
    showToast(`"${newTutorial.title}" added to Learn!`);
  };

  const deleteTutorial = (id) => {
    setTutorials((prev) => prev.filter((t) => t.id !== id));
    showToast("Tutorial removed");
  };

  const addToCart = (product, options = {}) => {
    const {
      qty = 1,
      selectedColor = product.colors?.[0] || "Default",
      customNote = "",
    } = options;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedColor === selectedColor &&
          item.customNote === customNote
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          qty: updated[existingIndex].qty + qty,
        };
        return updated;
      }
      return [
        ...prev,
        {
          ...product,
          qty,
          selectedColor,
          customNote,
          cartKey: `${product.id}-${selectedColor}-${Date.now()}`,
        },
      ];
    });
    showToast(`Added "${product.name}" to bag`);
  };

  const updateCartQty = (cartKey, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, qty: newQty } : item
      )
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from wishlist`);
        return prev.filter((item) => item.id !== product.id);
      }
      showToast(`Saved "${product.name}" to wishlist`);
      return [...prev, product];
    });
  };

  const toggleSaveTutorial = (tutorial) => {
    setSavedTutorials((prev) => {
      const exists = prev.some((t) => t.id === tutorial.id);
      if (exists) {
        showToast(`Removed "${tutorial.title}" from My Tutorials`);
        return prev.filter((t) => t.id !== tutorial.id);
      }
      showToast(`Saved "${tutorial.title}" to My Tutorials`);
      return [...prev, tutorial];
    });
  };

  const placeOrder = (shippingDetails, paymentInfo = {}) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;
    const newOrder = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      items: cart,
      subtotal,
      shipping,
      total: subtotal + shipping,
      shippingDetails,
      paymentMethod: paymentInfo.method || "Cash on Delivery",
      paymentStatus: paymentInfo.status || "Pay on Delivery",
      paymentRef: paymentInfo.ref || "",
      status: "Confirmed",
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast(`Order ${newOrder.id} confirmed!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order ${orderId} marked as ${status}`);
  };

  const submitCustomRequest = (requestData) => {
    const newReq = {
      id: `REQ-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      status: "Pending Quote",
      quotedPrice: "",
      adminReply: "",
      customerConfirmed: false,
      ...requestData,
    };
    setCustomRequests((prev) => [newReq, ...prev]);
    showToast(`Custom request ${newReq.id} submitted!`);
    return newReq;
  };

  const updateCustomRequest = (reqId, updates, toastMsg) => {
    setCustomRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, ...updates } : r))
    );
    showToast(toastMsg || `Updated request ${reqId}`);
  };

  const submitInquiry = ({ name, email, subject, message }) => {
    const newInq = {
      id: `INQ-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      status: "New",
      adminReply: "",
    };
    setInquiries((prev) => [newInq, ...prev]);
    showToast("Message sent! We'll reply soon.");
    return newInq;
  };

  const replyToInquiry = (id, adminReply) => {
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === id
          ? { ...inq, adminReply: adminReply.trim(), status: "Replied" }
          : inq
      )
    );
    showToast(`Reply saved for ${id}`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        tutorials,
        cart,
        cartCount,
        wishlist,
        savedTutorials,
        orders,
        customRequests,
        inquiries,
        registeredUsers: registeredUsers.map(({ name, email, joined }) => ({
          name,
          email,
          joined,
        })),
        user,
        setUser,
        signupUser,
        loginUser,
        isAdmin,
        loginAdmin,
        logoutAdmin,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        addProduct,
        updateProduct,
        deleteProduct,
        addProductReview,
        addTutorial,
        deleteTutorial,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        toggleSaveTutorial,
        placeOrder,
        updateOrderStatus,
        submitCustomRequest,
        updateCustomRequest,
        submitInquiry,
        replyToInquiry,
        showToast,
        toast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
