import React from "react";
import { Rose } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-[#eadfd5] bg-[#f4e5df]/60 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-12">
        <div className="flex items-center gap-2">
          <Rose size={22} className="text-[#c47f87]" />
          <span className="text-lg font-semibold text-[#5c4638]">
            YarnBloom
          </span>
          <span className="text-xs text-[#806b5d]">
            • Shop, Learn & Sell Handmade Crochet
          </span>
        </div>

        <div className="flex gap-6 text-sm text-[#5c4638]">
          <a href="#home" className="hover:text-[#c47f87]">
            Home
          </a>
          <a href="#shop" className="hover:text-[#c47f87]">
            Shop
          </a>
          <a href="#learn" className="hover:text-[#c47f87]">
            Learn
          </a>
          <a href="#sell" className="hover:text-[#c47f87]">
            Sell
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
