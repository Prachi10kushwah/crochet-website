import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, HeartHandshake, Sparkles, Users } from "lucide-react";

const AboutPage = () => {
  const pillars = [
    {
      icon: Sparkles,
      title: "Handmade Creativity",
      text: "Unlike mass-produced fast fashion, every crochet loop carries hours of patience, warmth, and artisan skill.",
    },
    {
      icon: HeartHandshake,
      title: "Supporting Small Creators",
      text: "We empower home-based crochet makers and independent studios to showcase their art and earn fairly.",
    },
    {
      icon: BookOpen,
      title: "Learning New Crochet Skills",
      text: "Through both YouTube video guides and clear step-by-step written tutorials, anyone can pick up a hook and bloom.",
    },
    {
      icon: Users,
      title: "Connecting Lovers & Sellers",
      text: "YarnBloom bridges thoughtful gift-givers, curious learners, and passionate makers in one cozy community.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDECE2] py-14">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6F4E37]">
            Our Story
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#11231e] sm:text-6xl">
            Where Every Loop Blooms into Community.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5C6B66]">
            YarnBloom began with a simple idea: crochet shouldn't just be tucked
            away in living rooms—it deserves a warm home where people can shop
            meaningful handmade pieces, learn the craft at their own pace, and
            turn their passion into an independent business.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#11231e] text-[#FDECE2]">
                  <Icon size={20} />
                </div>
                <h2 className="mt-4 font-serif text-2xl font-bold text-[#11231e]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6B66]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#11231e] p-8 text-[#FDECE2] sm:p-10">
          <div>
            <h3 className="font-serif text-3xl font-bold">
              Ready to explore YarnBloom?
            </h3>
            <p className="mt-1 text-sm text-[#FDECE2]/75">
              Shop handmade treasures, learn your first stitch, or open your
              seller studio today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="rounded-full bg-[#FDECE2] px-6 py-3 text-sm font-semibold text-[#11231e]"
            >
              Shop Now
            </Link>
            <Link
              to="/learn"
              className="rounded-full border border-[#FDECE2] px-6 py-3 text-sm font-semibold text-[#FDECE2]"
            >
              Start Learning
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
