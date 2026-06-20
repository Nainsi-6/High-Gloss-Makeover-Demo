import { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from "lucide-react";
import { TESTIMONIALS_DATA, TestimonialItem } from "../config";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  useEffect(() => {
    if (!isPaused) {
      autoScrollTimer.current = setInterval(() => {
        handleNext();
      }, 4000); // cycle every 4 seconds
    }

    return () => {
      if (autoScrollTimer.current) {
        clearInterval(autoScrollTimer.current);
      }
    };
  }, [isPaused, activeIndex]);

  return (
    <section id="reviews" className="py-16 md:py-20 bg-brand-surface/20 relative overflow-hidden select-none">
      
      {/* Absolute floating quotes background decoration */}
      <div className="absolute top-12 left-12 opacity-5 pointer-events-none text-brand-accent">
        <Quote className="w-40 h-40 transform -rotate-12" />
      </div>
      <div className="absolute bottom-12 right-12 opacity-5 pointer-events-none text-brand-gold">
        <Quote className="w-40 h-40 transform rotate-180" />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-brand-accent/25 bg-brand-surface mb-3">
            <MessageSquare className="w-3.5 h-3.5 text-brand-accent" />
            <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase">
              Client Praises
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-primary leading-tight">
            Reviews from Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-gold shimmer-text">
              High Gloss Guests
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-accent to-brand-gold mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Carousel Container */}
        <div
          id="testimonials-carousel"
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Card Wrapper */}
          <div className="relative overflow-hidden min-h-[340px] flex items-center justify-center py-6">
            {TESTIMONIALS_DATA.map((item: TestimonialItem, idx) => {
              // Active, next, previous calculation for 3D depth slide effects (only show side cards on desktop to prevent mobile horizontal overflow)
              let positionClass = "opacity-0 scale-75 pointer-events-none absolute translate-x-full";
              if (idx === activeIndex) {
                positionClass = "opacity-100 scale-100 z-20 relative translate-x-0";
              } else if (idx === (activeIndex - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length) {
                positionClass = "opacity-45 scale-90 z-10 absolute -translate-x-[60%] lg:-translate-x-[85%] blur-[2px] hidden md:flex";
              } else if (idx === (activeIndex + 1) % TESTIMONIALS_DATA.length) {
                positionClass = "opacity-45 scale-90 z-10 absolute translate-x-[60%] lg:translate-x-[85%] blur-[2px] hidden md:flex";
              }

              return (
                <div
                  id={`review-card-${item.id}`}
                  key={item.id}
                  className={`w-full max-w-[345px] md:max-w-2xl mx-auto bg-brand-card p-5 sm:p-6 md:p-10 rounded-2xl sm:rounded-3xl border border-brand-border/40 shadow-xl transition-all duration-700 ease-out flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start text-center md:text-left ${positionClass}`}
                >
                  {/* Left avatar block */}
                  <div className="relative flex-shrink-0 select-none">
                    <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-brand-accent to-brand-gold shadow-lg relative z-10">
                      <img
                        src={item.avatarUrl}
                        alt={item.name}
                        className="w-full h-full rounded-full object-cover bg-brand-surface"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Circle monogram badge if needed */}
                    <span className="absolute -bottom-1 -right-1 z-20 flex items-center justify-center w-7 h-7 bg-brand-gold text-brand-beige font-serif text-xs font-bold rounded-full border-2 border-brand-card shadow">
                      {item.initials}
                    </span>
                  </div>

                  {/* Right description block */}
                  <div className="flex-grow">
                    {/* Quote mark inside card */}
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-serif text-lg font-bold text-brand-primary">{item.name}</h4>
                        <p className="text-xs text-brand-accent font-semibold uppercase tracking-wider mt-0.5">
                          {item.service}
                        </p>
                      </div>
                      <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                        ))}
                      </div>
                    </div>

                    <p className="text-brand-secondary/90 font-sans font-light italic text-sm md:text-base leading-[1.6] mt-4">
                      "{item.text}"
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <button
            id="carousel-prev"
            onClick={handlePrev}
            className="absolute left-0 lg:-left-12 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-brand-border bg-brand-card text-brand-primary hover:text-brand-accent shadow-md flex items-center justify-center hover:scale-105 active:scale-95 z-30 transition-all cursor-pointer min-h-[44px]"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            id="carousel-next"
            onClick={handleNext}
            className="absolute right-0 lg:-right-12 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-brand-border bg-brand-card text-brand-primary hover:text-brand-accent shadow-md flex items-center justify-center hover:scale-105 active:scale-95 z-30 transition-all cursor-pointer min-h-[44px]"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicator dots */}
        <div className="flex justify-center items-center gap-2.5 mt-8 relative z-10">
          {TESTIMONIALS_DATA.map((_, dotIdx) => (
            <button
              id={`carousel-dot-${dotIdx}`}
              key={dotIdx}
              onClick={() => setActiveIndex(dotIdx)}
              className={`h-2 rounded-full transition-all duration-300 min-h-[44px] flex items-center ${
                dotIdx === activeIndex ? "w-8 bg-brand-accent" : "w-2 bg-brand-border hover:bg-brand-secondary/40"
              }`}
              aria-label={`Go to slide ${dotIdx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
