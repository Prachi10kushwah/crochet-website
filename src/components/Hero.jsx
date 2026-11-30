import React from "react";
import { ShoppingBag, BookOpen, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="bg-[#fffaf5]">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-12 md:grid-cols-2 lg:px-12 lg:py-16">
        {/* ----------- Left Content ---------- */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#c47f87]">
            Handmade • Creative • Beautiful
          </p>

          <h1 className="max-w-xl text-5xl font-semibold leading-tight text-[#5c4638] md:text-6xl lg:text-7xl">
            Where every loop
            <span className="block text-[#c47f87]">blooms</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#806b5d]">
            Discover beautiful handmade crochet pieces, learn new techniques
            step-by-step, and sell your own creations with the YarnBloom
            community.
          </p>

          {/* ------------ Buttons ------------------ */}
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#c47f87] px-7 py-3.5 font-medium text-white transition hover:bg-[#b56f77]"
            >
              <ShoppingBag size={18} />
              Explore Shop
            </a>
            <a
              href="#learn"
              className="inline-flex items-center gap-2 rounded-full border border-[#c47f87] bg-white px-7 py-3.5 font-medium text-[#5c4638] transition hover:bg-[#f4e5df]"
            >
              <BookOpen size={18} className="text-[#c47f87]" />
              Start Learning
            </a>
            <a
              href="#sell"
              className="inline-flex items-center gap-2 rounded-full border border-[#eadfd5] bg-[#f4e5df]/70 px-6 py-3.5 font-medium text-[#5c4638] transition hover:border-[#c47f87]"
            >
              <Sparkles size={18} className="text-[#c47f87]" />
              Sell Your Craft
            </a>
          </div>

          {/* ------------ Quick Pillars Bar ---------- */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#eadfd5] pt-6">
            <div>
              <p className="text-xl font-semibold text-[#5c4638]">100% Handmade</p>
              <p className="text-xs text-[#806b5d]">Curated indie makers</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-[#5c4638]">Step-by-Step</p>
              <p className="text-xs text-[#806b5d]">Beginner-friendly guides</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-[#5c4638]">Zero Fees</p>
              <p className="text-xs text-[#806b5d]">List your craft in mins</p>
            </div>
          </div>
        </div>

        {/* --------------- Right Visual ------------------ */}
        <div className="flex justify-center">
          <div className="relative flex h-[380px] w-full max-w-[480px] flex-col items-center justify-center rounded-[2rem] border border-[#eadfd5] bg-[#f4e5df] p-8 shadow-sm">
            <div className="text-8xl">🧶</div>
            <p className="mt-4 text-xl font-semibold text-[#5c4638]">
              Made with love
            </p>
            <p className="mt-1 text-center text-sm text-[#806b5d]">
              Shop finished pieces, master stitches, or open your mini yarn shop.
            </p>

            {/* Floating mini tags */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-[#fffaf5] px-3.5 py-1 text-xs font-medium text-[#5c4638] shadow-sm">
                🌼 Tote Bags
              </span>
              <span className="rounded-full bg-[#fffaf5] px-3.5 py-1 text-xs font-medium text-[#5c4638] shadow-sm">
                🐮 Plushies
              </span>
              <span className="rounded-full bg-[#fffaf5] px-3.5 py-1 text-xs font-medium text-[#5c4638] shadow-sm">
                📖 Free Patterns
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
