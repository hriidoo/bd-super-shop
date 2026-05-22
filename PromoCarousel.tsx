import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ShoppingBag } from 'lucide-react';

interface PromoCarouselProps {
  onCategorySelect: (category: string) => void;
}

const SLIDES = [
  {
    title: "MEGA FLASH SALE LIVE NOW!",
    description: "Get Up To 60% OFF on Traditional Dhakai Jamdani Saree & Premium Punjabi.",
    tagline: "Double 11 Celebrations",
    bgColor: "from-[#F57224] to-[#f47f3b]",
    image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=600&auto=format&fit=crop",
    categoryLink: "Women's Fashion",
    cta: "Shop Fashion"
  },
  {
    title: "Upgrade Your Tech Setup",
    description: "Unbeatable deals on Redmi Note series, Anker Noise-Canceling Earbuds, and Smartwatches.",
    tagline: "Free Delivery Countrywide",
    bgColor: "from-slate-900 to-[#F57224]",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop",
    categoryLink: "Electronics",
    cta: "Explore Electronics"
  },
  {
    title: "Pure & Organic Groceries",
    description: "Premium mustard oil, pure wild-hill honey, and direct high-lands tea selection.",
    tagline: "100% Certified Organic",
    bgColor: "from-[#e45115] to-[#fbc42b]",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=600&auto=format&fit=crop",
    categoryLink: "Groceries",
    cta: "Add to Kitchen"
  }
];

export const PromoCarousel: React.FC<PromoCarouselProps> = ({ onCategorySelect }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const activeSlide = SLIDES[currentSlide];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-md bg-gradient-to-r select-none h-[220px] sm:h-[280px] md:h-[340px]">
      {/* Background gradients */}
      <div className={`absolute inset-0 bg-gradient-to-r ${activeSlide.bgColor} transition-all duration-700 ease-in-out`} />

      {/* Slide Content */}
      <div className="absolute inset-0 flex items-center px-6 sm:px-12 md:px-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-center">
          <div className="text-white space-y-2 md:space-y-4 max-w-lg">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] md:text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              {activeSlide.tagline}
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              {activeSlide.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-light line-clamp-2 md:line-clamp-none">
              {activeSlide.description}
            </p>
            <div>
              <button
                onClick={() => onCategorySelect(activeSlide.categoryLink)}
                className="inline-flex items-center gap-2 bg-white text-[#F57224] hover:bg-orange-50 font-bold text-xs md:text-sm px-5 py-2 md:py-2.5 rounded-lg shadow transition-transform py-2 active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {activeSlide.cta}
              </button>
            </div>
          </div>

          {/* Sliced Product Promo image */}
          <div className="hidden md:flex justify-end items-center h-full relative">
            <div className="w-[280px] h-[280px] relative rounded-2xl overflow-hidden border-4 border-white/20 shadow-xl group cursor-pointer">
              <img
                src={activeSlide.image}
                alt="Promo Item"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 bg-[#F57224] text-white font-bold text-xs px-2 py-1 rounded-md">
                60% OFF
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Navigation controls */}
      <button
        onClick={handlePrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors shadow outline-none"
        aria-label="Previous promo slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors shadow outline-none"
        aria-label="Next promo slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === currentSlide ? 'bg-white px-2' : 'bg-white/40'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
