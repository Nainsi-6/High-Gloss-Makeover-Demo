import React from "react";
import { Palette, Scissors, Sparkles, Heart, Flower, Layers, Clock, ArrowUpRight } from "lucide-react";
import { SERVICES_DATA, ServiceItem } from "../config";

interface ServicesProps {
  onOpenBooking: () => void;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "hair-coloring": Palette,
  "haircut-styling": Scissors,
  "hair-smoothening": Sparkles,
  "bridal-makeup": Heart,
  "skincare-facials": Flower,
  "nail-art": Layers,
};

export default function Services({ onOpenBooking }: ServicesProps) {
  return (
    <section id="services" className="py-16 md:py-20 bg-brand-bg relative overflow-hidden select-none">
      
      {/* Absolute decorative ambient bubbles */}
      <div className="absolute top-1/4 -left-36 w-96 h-96 bg-brand-surface/60 rounded-full blur-3xl pointer-events-none opacity-50"></div>
      <div className="absolute bottom-1/4 -right-36 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl pointer-events-none opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
        
        {/* Title elements */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-brand-accent/25 bg-brand-surface mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase">
              Our Specialties
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-primary leading-tight">
            Our Signature{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-gold shimmer-text">
              Services
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-accent to-brand-gold mx-auto mt-3 rounded-full"></div>
          <p className="text-brand-secondary font-semibold font-sans text-xs sm:text-sm md:text-base mt-4 max-w-lg mx-auto leading-[1.6]">
            Indulge in our carefully curated suite of high-luxury beautification procedures designed to deliver absolute glamour.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service: ServiceItem, index) => {
            const IconComponent = ICON_MAP[service.id] || Sparkles;

            return (
              <div
                id={`service-card-${service.id}`}
                key={service.id}
                className="group relative max-w-[345px] sm:max-w-none mx-auto w-full rounded-2xl sm:rounded-3xl bg-brand-card border border-brand-border/40 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 card-shine"
              >
                {/* Image panel with soft pink gradient mask */}
                <div className="relative h-60 w-full overflow-hidden select-none">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Subtle brand tint mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-black/10 to-transparent"></div>
                  
                  {/* Absolute Badge showing starting price */}
                  <div className="absolute bottom-4 left-4 bg-brand-card/90 backdrop-blur-md border border-brand-border px-3 py-1.5 rounded-xl shadow-md flex items-center gap-1">
                    <span className="text-[10px] uppercase tracking-wider text-brand-secondary font-bold">Starts From</span>
                    <span className="text-sm font-serif font-extrabold text-brand-accent">₹{service.priceStart}</span>
                  </div>

                  {/* Absolute icon overlay */}
                  <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-gradient-to-tr from-brand-accent to-brand-gold p-0.5 shadow-md flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
                    <div className="w-full h-full rounded-full bg-brand-card flex items-center justify-center text-brand-accent group-hover:text-brand-gold transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 text-left flex flex-col justify-between min-h-[190px]">
                  <div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-brand-primary group-hover:text-brand-accent transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm text-brand-secondary font-medium mt-2 line-clamp-3 leading-[1.6]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-brand-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-brand-secondary font-medium">
                      <Clock className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{service.duration}</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenBooking();
                      }}
                      className="text-xs font-bold uppercase tracking-widest text-brand-accent group-hover:text-brand-gold flex items-center gap-1 transition-colors duration-300 cursor-pointer min-h-[44px] flex items-center"
                    >
                      Book Now
                      <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Glowing border outline overlay on hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-accent/25 rounded-3xl pointer-events-none transition-colors duration-500"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
