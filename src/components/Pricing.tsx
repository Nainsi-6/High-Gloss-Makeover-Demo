import { Check, Sparkles, ArrowRight } from "lucide-react";
import { PACKAGES_DATA, PackageItem } from "../config";

interface PricingProps {
  onOpenBooking: () => void;
}

export default function Pricing({ onOpenBooking }: PricingProps) {
  return (
    <section id="packages" className="py-16 md:py-20 bg-brand-surface/20 relative overflow-hidden select-none">
      
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
        
        {/* Title Block */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-brand-accent/25 bg-brand-surface mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase">
              Curated Packages
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-primary leading-tight">
            Exclusive Luxury{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-gold shimmer-text">
              Rituals
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-accent to-brand-gold mx-auto mt-3 rounded-full"></div>
          <p className="text-brand-secondary font-semibold font-sans text-xs sm:text-sm md:text-base mt-4 max-w-lg mx-auto leading-[1.6]">
            Choose from our specialized bundled memberships for complete head-to-toe clinical pampering and high-fashion styling.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch max-w-6xl mx-auto">
          {PACKAGES_DATA.map((item: PackageItem) => (
            <div
              id={`package-card-${item.id}`}
              key={item.id}
              className={`relative max-w-[345px] lg:max-w-none mx-auto w-full rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 bg-brand-card border transition-all duration-500 overflow-hidden flex flex-col justify-between hover:-translate-y-2.5 ${
                item.isPopular
                  ? "border-brand-accent shadow-2xl scale-100 lg:scale-105 z-10"
                  : "border-brand-border/40 shadow-md hover:shadow-xl"
              }`}
            >
              {/* Shine glow behind popular tier */}
              {item.isPopular && (
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-accent to-brand-gold"></div>
              )}

              {/* Top Section */}
              <div className="text-left">
                <div className="flex flex-col gap-2 mb-3">
                  {/* Ribbon Badge for Popular - Inline to prevent text overlapping */}
                  {item.isPopular && (
                    <div className="w-fit">
                      <span className="inline-flex items-center gap-1.2 px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-widest uppercase bg-gradient-to-r from-brand-accent to-brand-gold text-brand-beige shadow-sm animate-pulse">
                        <Sparkles className="w-2.5 h-2.5" />
                        Most Popular
                      </span>
                    </div>
                  )}
                  <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-brand-secondary leading-normal">
                    {item.tagline}
                  </span>
                </div>
                <h3 className="font-serif text-base sm:text-lg md:text-xl font-bold text-brand-primary">
                  {item.name}
                </h3>
                
                {/* Price Indicator */}
                <div className="flex items-baseline gap-1 mt-4 sm:mt-6 mb-4 sm:mb-6">
                  <span className="text-xl sm:text-2xl font-serif font-semibold text-brand-primary">₹</span>
                  <span className="text-3xl sm:text-4xl font-serif font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-gold">
                    {item.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[9px] sm:text-[10px] tracking-widest text-brand-secondary font-bold uppercase ml-2">All Inclusive</span>
                </div>

                <div className="w-full h-px bg-brand-border/30 my-4 sm:my-6"></div>

                {/* Features checklist */}
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 sm:gap-3 text-left">
                      <div className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-gradient-to-tr from-brand-accent to-brand-gold p-0.5 shadow flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-full h-full rounded-full bg-brand-card flex items-center justify-center text-brand-accent">
                          <Check className="w-2.5 h-2.5 text-brand-accent font-extrabold" />
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-brand-secondary font-sans leading-[1.6]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking CTA Button */}
              <div className="text-center pt-2 sm:pt-4">
                <button
                  id={`pkg-book-btn-${item.id}`}
                  onClick={onOpenBooking}
                  className={`w-full py-3 px-5 sm:py-3.5 sm:px-6 rounded-full text-[11px] sm:text-xs font-extrabold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] ${
                    item.isPopular
                      ? "text-brand-beige bg-gradient-to-r from-brand-accent to-brand-gold shadow-lg hover:shadow-2xl glow-pulse"
                      : "text-brand-accent bg-transparent hover:bg-brand-surface border border-brand-accent/40"
                  }`}
                >
                  Indulge Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
