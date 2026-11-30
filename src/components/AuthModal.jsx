import React, { useState } from "react";
import { Rose, X } from "lucide-react";

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email.");
      return;
    }
    onLogin({ name: name.trim(), email: email.trim() });
    setName("");
    setEmail("");
    setError("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-[#eadfd5] bg-[#fffaf5] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[#5c4638] hover:bg-[#f4e5df]"
          aria-label="Close login modal"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2">
          <Rose size={24} className="text-[#c47f87]" />
          <span className="text-xl font-semibold text-[#5c4638]">
            Welcome to YarnBloom
          </span>
        </div>
        <p className="mt-1.5 text-sm text-[#806b5d]">
          Sign in to save your studio name, track orders, and list creations.
        </p>

        {error && (
          <div className="mt-4 rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Prachi"
              className="w-full rounded-xl border border-[#eadfd5] bg-white px-3.5 py-2.5 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#5c4638]">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#eadfd5] bg-white px-3.5 py-2.5 text-sm text-[#5c4638] focus:border-[#c47f87] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#c47f87] py-3 text-sm font-medium text-white transition hover:bg-[#b56f77]"
          >
            Continue to YarnBloom
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
