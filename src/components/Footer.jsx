import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import logo from "../assets/logo.png";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#E8CFC0] bg-[#11231e] text-[#FDECE2]">
      <div className="grid w-full gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-5 lg:px-12">
        {/* Brand */}
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center">
            <div className="inline-flex items-center rounded-2xl bg-[#FDECE2] px-4 py-2 shadow-sm">
              <img
                src={logo}
                alt="YarnBloom"
                className="h-16 w-auto object-contain"
              />
            </div>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FDECE2]/75">
            A warm marketplace and learning studio dedicated to handmade crochet
            artistry. Buy unique creations and master new stitches step-by-step.
          </p>

          {/* Newsletter */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B82]">
              Join Our Yarn Letter
            </p>
            {subscribed ? (
              <p className="mt-2 text-sm text-[#D99B82]">
                Thank you for subscribing! Watch your inbox for free patterns.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-2 flex max-w-sm gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-[#FDECE2]/20 bg-[#1c352e] px-4 py-2 text-xs text-[#FDECE2] placeholder-[#FDECE2]/50 focus:border-[#D99B82] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#D99B82] px-4 py-2 text-xs font-semibold text-[#11231e] transition hover:bg-[#FDECE2]"
                >
                  <Send size={13} />
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-[#FDECE2]">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#FDECE2]/75">
            <li>
              <Link to="/" className="hover:text-[#D99B82]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-[#D99B82]">
                Shop Marketplace
              </Link>
            </li>
            <li>
              <Link to="/custom-order" className="hover:text-[#D99B82]">
                Custom Order Builder
              </Link>
            </li>
            <li>
              <Link to="/learn" className="hover:text-[#D99B82]">
                Learn Crochet
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#D99B82]">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-[#D99B82]">
                Admin Portal
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories & Learning */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-[#FDECE2]">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#FDECE2]/75">
            <li>
              <Link
                to="/shop?category=Crochet%20Flowers"
                className="hover:text-[#D99B82]"
              >
                Crochet Flowers
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=Crochet%20Bags"
                className="hover:text-[#D99B82]"
              >
                Crochet Bags
              </Link>
            </li>
            <li>
              <Link
                to="/shop?category=Crochet%20Toys%20%26%20Plushies"
                className="hover:text-[#D99B82]"
              >
                Toys & Plushies
              </Link>
            </li>
            <li>
              <Link to="/learn?level=Beginner" className="hover:text-[#D99B82]">
                Beginner Tutorials
              </Link>
            </li>
            <li>
              <Link to="/learn" className="hover:text-[#D99B82]">
                Written Step Guides
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="font-serif text-lg font-semibold text-[#FDECE2]">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-[#FDECE2]/75">
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-[#D99B82]" />
              prachi@yarnbloom.in
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-[#D99B82]" />
              +91 1234567890
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={15} className="text-[#D99B82]" />
              Khargone & Indore, India
            </li>
          </ul>

          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FDECE2]/20 text-[#FDECE2] transition hover:border-[#D99B82] hover:bg-[#D99B82]/10 hover:text-[#D99B82]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              title="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FDECE2]/20 text-[#FDECE2] transition hover:border-[#D99B82] hover:bg-[#D99B82]/10 hover:text-[#D99B82]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
              title="Pinterest"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FDECE2]/20 text-[#FDECE2] transition hover:border-[#D99B82] hover:bg-[#D99B82]/10 hover:text-[#D99B82]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.79-.17-2 .04-2.86.18-.78 1.22-5.17 1.22-5.17s-.31-.62-.31-1.55c0-1.45.84-2.54 1.89-2.54.89 0 1.32.67 1.32 1.47 0 .9-.57 2.24-.87 3.49-.25 1.04.52 1.89 1.55 1.89 1.86 0 3.29-1.96 3.29-4.79 0-2.5-1.8-4.25-4.37-4.25-2.98 0-4.72 2.23-4.72 4.54 0 .9.35 1.86.78 2.38.09.1.1.2.07.3-.08.33-.26 1.04-.29 1.19-.05.19-.15.23-.35.14-1.31-.61-2.13-2.53-2.13-4.07 0-3.31 2.41-6.36 6.94-6.36 3.64 0 6.47 2.6 6.47 6.07 0 3.62-2.28 6.53-5.45 6.53-1.06 0-2.06-.55-2.4-1.2l-.65 2.49c-.24.91-.88 2.05-1.31 2.75.99.31 2.04.47 3.13.47 5.52 0 10-4.48 10-10S17.52 2 12 2Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FDECE2]/10 px-5 py-5 text-center text-xs text-[#FDECE2]/60">
        © {new Date().getFullYear()} YarnBloom. Handmade with love, crafted to bloom.
      </div>
    </footer>
  );
};

export default Footer;
