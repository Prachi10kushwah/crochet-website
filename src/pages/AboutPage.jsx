import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

const AboutPage = () => {
  const { user, submitInquiry } = useStore();
  const [contactForm, setContactForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (
      !contactForm.name.trim() ||
      !contactForm.email.trim() ||
      !contactForm.message.trim()
    ) {
      return;
    }
    submitInquiry(contactForm);
    setSent(true);
    setContactForm({
      name: user?.name || "",
      email: user?.email || "",
      subject: "",
      message: "",
    });
  };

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

        {/* Contact / Customer Inquiry Form */}
        <div className="mt-12 grid gap-8 rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
              Get in Touch
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#11231e] sm:text-4xl">
              Have a Question or Bulk Inquiry?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C6B66]">
              Send us a message about gift hampers, yarn care, tutorial doubts,
              or order support. Our team reads every inquiry in the studio.
            </p>
          </div>

          <form
            onSubmit={handleInquirySubmit}
            className="space-y-3.5 lg:col-span-7"
          >
            {sent && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
                <CheckCircle2 size={17} />
                Message received! Our studio will get back to you soon.
              </div>
            )}

            <div className="grid gap-3.5 sm:grid-cols-2">
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) =>
                  setContactForm({ ...contactForm, name: e.target.value })
                }
                placeholder="Your Name *"
                className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
              />
              <input
                type="email"
                required
                value={contactForm.email}
                onChange={(e) =>
                  setContactForm({ ...contactForm, email: e.target.value })
                }
                placeholder="Email Address *"
                className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
              />
            </div>

            <input
              type="text"
              value={contactForm.subject}
              onChange={(e) =>
                setContactForm({ ...contactForm, subject: e.target.value })
              }
              placeholder="Subject (e.g. Wedding Return Gifts, Tutorial Question)"
              className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
            />

            <textarea
              rows={3}
              required
              value={contactForm.message}
              onChange={(e) =>
                setContactForm({ ...contactForm, message: e.target.value })
              }
              placeholder="Write your message here... *"
              className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
            />

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#11231e] px-6 py-3 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
            >
              <Send size={15} />
              Send Inquiry
            </button>
          </form>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#11231e] p-8 text-[#FDECE2] sm:p-10">
          <div>
            <h3 className="font-serif text-3xl font-bold">
              Ready to explore YarnBloom?
            </h3>
            <p className="mt-1 text-sm text-[#FDECE2]/75">
              Shop handmade treasures, learn your first stitch, or customize
              your own piece today.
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
