import React, { useEffect, useState } from "react";
import { Sparkles, ArrowRight, Play, Star } from "lucide-react";
import { SALON_CONFIG } from "../config";

interface HeroProps {
  onOpenBooking: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const headlineWords = "Where Beauty Meets Brilliance".split(" ");

  useEffect(() => {
    // Generate sparkle/shimmer particles
    const generated: Particle[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      size: Math.random() * 6 + 4, // size in pixels
      delay: Math.random() * 5, // animation delay in seconds
      duration: Math.random() * 6 + 6, // animation duration
    }));
    setParticles(generated);
  }, []);

  const handleScrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const servicesSection = document.querySelector("#services");
    if (servicesSection) {
      const offsetTop = servicesSection.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-brand-bg select-none"
    >
      {/* Background with gloss overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&q=80"
          alt="Premium luxury beauty salon"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.70] dark:brightness-[0.45] transition-all duration-700"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        {/* Soft pink / gold overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-surface/20 via-brand-bg/60 to-brand-bg"></div>
        <div className="absolute inset-0 bg-radial-at-t from-brand-accent/20 via-transparent to-transparent"></div>
      </div>

      {/* Particle container */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute bg-brand-gold rounded-full opacity-0 animate-pulse float-particle shadow-sm"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `floatUp ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`,
              boxShadow: "0 0 10px rgba(212, 175, 55, 0.6)"
            }}
          >
            <Sparkles className="w-full h-full text-brand-gold/60" />
          </div>
        ))}
      </div>

      {/* Content wrapper */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-center lg:text-left">
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-card/75 backdrop-blur-md border border-brand-border/45 shadow-sm mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-brand-accent animate-spin-slow" />
            <span className="text-xs font-bold tracking-widest text-brand-accent uppercase font-sans">
              Luxurious Experience awaits
            </span>
          </div>

          {/* Staggered Animated Headline */}
          <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight text-brand-beige mb-5 leading-tight drop-shadow-sm">
            {headlineWords.map((word, index) => (
              <span
                key={index}
                className="inline-block mr-2 sm:mr-3 transform opacity-0 animate-word-fade"
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationFillMode: "forwards"
                }}
              >
                {word === "Beauty" || word === "Brilliance" ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-pink-400 to-brand-gold shimmer-text animate-pulse">
                    {word}
                  </span>
                ) : (
                  word
                )}
              </span>
            ))}
          </h1>

          {/* Subtext */}
          <p className="text-sm sm:text-base text-brand-beige font-semibold max-w-xl mb-8 leading-[1.6] font-sans drop-shadow-sm">
            {SALON_CONFIG.taglineSecondary}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            {/* CTA 1: Book Appointment with pulse glo */}
            <button
              id="hero-book-btn"
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-4 rounded-full text-xs font-bold tracking-widest text-brand-beige uppercase bg-gradient-to-r from-brand-accent to-brand-gold shadow-lg glow-pulse transition-transform duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer border-0"
            >
              Book An Appointment
              <ArrowRight className="w-4 h-4 text-brand-beige" />
            </button>

            {/* CTA 2: View Our Work with high contrast support */}
            <button
              id="hero-view-btn"
              onClick={handleScrollToServices}
              className="w-full sm:w-auto px-8 py-4 rounded-full text-xs font-extrabold tracking-widest text-brand-beige uppercase bg-transparent border-2 border-brand-beige hover:bg-brand-beige/10 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              View Our Work
              <Play className="w-3.5 h-3.5 fill-brand-beige text-brand-beige" />
            </button>
          </div>
        </div>

        {/* Hero visual elements/badge on the right */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          
          <div className="relative w-56 h-56 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border border-brand-border/20 p-2 sm:p-2.5 animate-float select-none">
            {/* Glam Ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-accent via-transparent to-brand-gold opacity-30 animate-spin-slow"></div>
            {/* Center salon imagery */}
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-brand-border shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80"
                alt="Luxury salon finish"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/60 to-transparent"></div>
            </div>

            {/* Floating Star badge */}
            <div
              id="hero-floating-badge"
              className="absolute -bottom-3 right-0 sm:right-6 bg-brand-card/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-4 shadow-xl border border-brand-border flex items-center gap-2.5 sm:gap-3 transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-brand-accent to-brand-gold flex items-center justify-center text-brand-beige shadow shrink-0">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              </div>
              <div className="text-left">
                <p className="font-serif font-black text-brand-primary text-sm sm:text-lg leading-none">⭐ {SALON_CONFIG.rating}</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-brand-secondary font-bold">({SALON_CONFIG.reviewCount}+ Reviews)</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Dynamic Floating particles style keyframe */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(100vh) scale(0.2) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-100px) scale(0.8) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes word-fade {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-word-fade {
          animation: word-fade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-spin-slow {
          animation: spin 15s linear infinite;
        }
      `}</style>
    </section>
  );
}
