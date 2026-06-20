import { useState } from "react";
import { Instagram, Eye, X, Sparkles, Sliders } from "lucide-react";
import { GALLERY_IMAGES } from "../config";

export default function InstagramGrid() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 md:py-20 bg-brand-bg relative overflow-hidden select-none">
      
      {/* Decorative spark floating element */}
      <div className="absolute top-1/4 right-1/4 text-brand-gold/15 pointer-events-none animate-bounce">
        <Sparkles className="w-16 h-16" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-brand-accent/25 bg-brand-surface mb-3">
            <Instagram className="w-3.5 h-3.5 text-brand-accent" />
            <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase">
              Social Lookbook
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-primary leading-tight">
            Our Instagram{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-gold shimmer-text">
              Masterpieces
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-accent to-brand-gold mx-auto mt-3 rounded-full"></div>
          <p className="text-brand-secondary font-semibold font-sans text-xs sm:text-sm md:text-base mt-4 max-w-lg mx-auto leading-[1.6]">
            Follow our daily hair color recipes, bridal preps, and micro-aesthetic skin glows at <a href="https://instagram.com/highgloss_beautysalon" target="_blank" rel="noopener noreferrer" className="text-brand-accent underline hover:text-brand-gold font-bold transition-colors">@highgloss</a>
          </p>
        </div>

        {/* Masonry-equivalent Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {GALLERY_IMAGES.map((imgUrl, index) => {
            // Apply different heights to make it look like a dynamic masonry grid
            const aspectClass = index % 3 === 0 ? "h-48 sm:h-64 md:h-80 lg:h-[400px]" : "h-40 sm:h-52 md:h-64 lg:h-[300px]";
            
            return (
              <div
                id={`gallery-item-${index}`}
                key={index}
                onClick={() => setSelectedImage(imgUrl)}
                className={`relative rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl group cursor-zoom-in border border-brand-border/30 transition-all duration-500 hover:-translate-y-1 ${aspectClass}`}
              >
                {/* Image */}
                <img
                  src={imgUrl}
                  alt={`High Gloss Salon Portfolio - ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Soft pink brand gradient overlay (15% opacity to transparent) */}
                <div className="absolute inset-0 bg-gradient-to-b from-brand-accent/25 via-transparent to-brand-accent/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                {/* Hover eye view overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="relative flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-brand-card/90 flex items-center justify-center text-brand-accent shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <Eye className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-beige font-bold bg-brand-primary/80 px-2.5 py-1 rounded-full backdrop-blur-sm transform translate-y-6 group-hover:translate-y-0 transition-all duration-300">
                      Expand Look
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          id="gallery-lightbox"
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button */}
          <button
            id="lightbox-close"
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-brand-beige cursor-pointer transition-colors shadow"
            aria-label="Close Preview"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Scale Active Image container */}
          <div
            className="relative max-w-4xl max-h-[85vh] rounded-3xl overflow-hidden border border-brand-accent/30 shadow-2xl animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="High Gloss Look Closeup"
              className="w-full h-auto max-h-[80vh] object-contain bg-neutral-900 rounded-3xl"
              referrerPolicy="no-referrer"
            />
            
            {/* Gloss subtle glow overlay banner */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/8 w-full p-4 text-brand-beige/90 text-center font-serif text-sm italic py-5 flex items-center justify-center gap-1.5 bg-neutral-950/70 border-t border-brand-beige/10">
              <Instagram className="w-4 h-4 text-brand-accent" />
              <span>Perfected with Glossy precision at High Gloss Beauty Salon</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
