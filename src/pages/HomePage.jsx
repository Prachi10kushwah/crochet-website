import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ShoppingBag, Sparkles, Star } from "lucide-react";
import { CATEGORIES, CUSTOMER_REVIEWS } from "../data/crochetData";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import TutorialCard from "../components/TutorialCard";
import ImageWithFallback from "../components/ImageWithFallback";
import {
  VideoTutorialModal,
  WrittenTutorialModal,
} from "../components/TutorialModals";

const HomePage = () => {
  const { products, tutorials } = useStore();
  const [videoTut, setVideoTut] = useState(null);
  const [writtenTut, setWrittenTut] = useState(null);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const featuredTutorials = tutorials.slice(0, 3);

  const productReviews = products.flatMap((p) =>
    (p.reviews || []).map((rev) => ({
      id: `${p.id}-${rev.id}`,
      name: rev.author,
      role: `Verified Buyer • ${p.name}`,
      rating: rev.rating,
      text: rev.comment,
      isNew: rev.date === "Just now",
    }))
  );

  const displayedReviews = [
    ...productReviews.filter((r) => r.isNew),
    ...CUSTOMER_REVIEWS,
    ...productReviews.filter((r) => !r.isNew),
  ].slice(0, 3);

  return (
    <div className="bg-[#FDECE2]">
      {/* 1. Hero Section */}
      <section className="w-full px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8CFC0] bg-[#FFF8F3] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#6F4E37]">
              <Sparkles size={13} />
              Artisan Crochet Platform
            </span>

            <h1 className="mt-5 font-serif text-5xl font-bold leading-[1.08] text-[#11231e] sm:text-6xl lg:text-[4.25rem]">
              Handmade with Love, Crafted to Bloom.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C6B66] sm:text-lg">
              Discover beautiful handmade crochet creations and learn the art of
              crochet.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#11231e] px-7 py-3.5 text-sm font-medium text-[#FDECE2] transition hover:bg-[#2A3F38]"
              >
                <ShoppingBag size={17} />
                Explore Collection
              </Link>
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 rounded-full border border-[#11231e] bg-[#FFF8F3] px-7 py-3.5 text-sm font-medium text-[#11231e] transition hover:bg-[#11231e] hover:text-[#FDECE2]"
              >
                <BookOpen size={17} />
                Start Learning
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#E8CFC0] bg-[#FFF8F3] p-3 shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=1000&q=85"
                alt="Handmade crochet bouquet banner"
                className="h-[360px] w-full rounded-[1.5rem] object-cover sm:h-[430px]"
              />
              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3]/95 p-4 backdrop-blur-xs sm:max-w-xs">
                <p className="font-serif text-xl font-semibold text-[#11231e]">
                  100% Handcrafted
                </p>
                <p className="mt-0.5 text-xs text-[#5C6B66]">
                  Every stitch made by independent crochet creators & studios.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="border-t border-[#E8CFC0] bg-[#FFF8F3] py-16">
        <div className="w-full px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
                Curated Collections
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#11231e] sm:text-4xl">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#11231e] hover:text-[#6F4E37]"
            >
              View All Products <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                className="group overflow-hidden rounded-2xl border border-[#E8CFC0] bg-[#FDECE2]/50 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5DFD2]">
                  <ImageWithFallback
                    src={cat.image}
                    alt={cat.name}
                    fallbackEmoji={cat.emoji}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-xl font-semibold text-[#11231e]">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5C6B66]">{cat.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="border-t border-[#E8CFC0] bg-[#FDECE2] py-16">
        <div className="w-full px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
                Handpicked Favorites
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#11231e] sm:text-4xl">
                Featured Crochet Pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#11231e] hover:text-[#6F4E37]"
            >
              Browse Marketplace <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Learn Crochet Section */}
      <section className="border-t border-[#E8CFC0] bg-[#FFF8F3] py-16">
        <div className="w-full px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
                Video & Written Guides
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#11231e] sm:text-4xl">
                Learn Crochet Step-by-Step
              </h2>
            </div>
            <Link
              to="/learn"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#11231e] hover:text-[#6F4E37]"
            >
              All Tutorials <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredTutorials.map((tut) => (
              <TutorialCard
                key={tut.id}
                tutorial={tut}
                onWatchVideo={setVideoTut}
                onReadSteps={setWrittenTut}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews */}
      <section className="border-t border-[#E8CFC0] bg-[#FDECE2] py-16">
        <div className="w-full px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
              Community Love
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#11231e] sm:text-4xl">
              What Our Makers & Buyers Say
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {displayedReviews.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-6"
              >
                <div className="flex gap-1 text-[#D99B82]">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} size={15} className="fill-[#D99B82]" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#5C6B66]">
                  "{review.text}"
                </p>
                <div className="mt-5 border-t border-[#E8CFC0] pt-3">
                  <p className="font-serif text-lg font-semibold text-[#11231e]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#6F4E37]">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VideoTutorialModal
        tutorial={videoTut}
        onClose={() => setVideoTut(null)}
      />
      <WrittenTutorialModal
        tutorial={writtenTut}
        onClose={() => setWrittenTut(null)}
      />
    </div>
  );
};

export default HomePage;
