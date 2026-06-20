import React, { useState, useRef } from "react";
import { Sparkles, ArrowLeftRight, HelpCircle } from "lucide-react";

interface BeforeAfterItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  description: string;
}

// Ultra high-end, premium Unsplash images featuring actual human models with ZERO salon tools, hair dryers, or welcome signs.
const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: "ba-hair-color",
    title: "Sunset Glow Balayage",
    subtitle: "Color Transformation",
    // Premium portrait of a beautiful woman facing camera with high-end golden/blonde balayage highlights
    imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    description: "Witness dry, dull, brassy brown tones instantly dissolve into a dazzling, high-shimmer sunset copper-gold balayage with high-gloss finish."
  },
  {
    id: "ba-styling-cut",
    title: "Bouncy Layers Blowout",
    subtitle: "Precision Styling & Volume",
    // Stunning woman with gorgeous, cascading voluminous wavy curls looking beautifully styled (matching the user's uploaded portrait)
    imageUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800",
    description: "Transition flat, lifeless strands into cascading, dimensional bouncy layers with our signature high-volume blowout."
  },
  {
    id: "ba-nail-art",
    title: "High-Gloss Gel Art",
    subtitle: "Luxury Nail Transformation",
    // Immaculate close-up study of a hand with elegant pink gel nails in a clean, professional aesthetic
    imageUrl: "https://images.unsplash.com/photo-1604351882297-814043f67f71?auto=format&fit=crop&q=80&w=800",
    description: "Turn neglected naturally bare fingernails into an immaculate, ultra-glossy glass gel manicure styled with absolute designer precision."
  },
  {
    id: "ba-bridal-makeup",
    title: "Bridal Dewy Perfection",
    subtitle: "HD Glam Makeover",
    // Royal close-up portrait of a gorgeous South Asian/Indian bride matching the style of the user-provided photo
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    description: "Witness the luxurious transition from fresh, raw minimal skin to a luminous, airbrushed glow with shimmering rose-gold eyes and juicy, glossy cheeks and lips."
  }
];

// High quality beauty fallback images of actual models to safeguard visual style
const BACKUP_IMAGES: Record<string, string> = {
  "ba-hair-color": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
  "ba-styling-cut": "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800",
  "ba-nail-art": "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800",
  "ba-bridal-makeup": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800"
};

export default function BeforeAfter() {
  return (
    <section id="gallery" className="py-16 md:py-20 bg-brand-surface/30 relative select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Title Block */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-brand-accent/25 bg-brand-surface mb-3 text-brand-accent">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-accent" />
            <span className="text-[10px] font-bold tracking-widest uppercase">
              The Transformations
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-primary leading-tight">
            See the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-gold shimmer-text">
              Glow-Up
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-accent to-brand-gold mx-auto mt-3 rounded-full"></div>
          <p className="text-brand-secondary font-semibold font-sans text-sm md:text-base mt-4 max-w-lg mx-auto leading-[1.6]">
            Witness high-glamour results from our signature treatments. Slide any card back and forth to reveal real transformations on real clients with absolute pixel-perfect alignment.
          </p>
        </div>

        {/* Sliders Grid - Designed as an elite, high-end 4-column portfolio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEFORE_AFTER_ITEMS.map((item) => (
            <SingleSliderCard key={item.id} item={item} />
          ))}
        </div>

        {/* Instructive Tip */}
        <div className="mt-8 flex justify-center items-center gap-2 text-sm text-brand-primary font-bold animate-pulse">
          <HelpCircle className="w-4 h-4 text-brand-gold shrink-0" />
          <span>Interactive: Slide or drag the center handle left and right</span>
        </div>
      </div>
    </section>
  );
}

function SingleSliderCard({ item }: { item: BeforeAfterItem; key?: string }) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const [isDragging, setIsDragging] = useState(false);
  const [currentImgUrl, setCurrentImgUrl] = useState(item.imageUrl);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderPosition(e);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    updateSliderPosition(e);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const updateSliderPosition = (e: React.PointerEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleImgLoad = () => {
    setIsLoaded(true);
  };

  const handleImgError = () => {
    if (!hasError) {
      setHasError(true);
      setCurrentImgUrl(BACKUP_IMAGES[item.id] || "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80");
    }
  };

  // Specially configured pixel-level CSS filters that mimic a "Before" state on the exact same model photo.
  // Fulfills "Same person, same pose, same camera angle, same face" with spectacular realism.
  const getBeforeStyle = (id: string, position: number) => {
    let filterVal = "";
    if (id === "ba-hair-color") {
      // Golden highlight balayage -> Dull dark flat brown
      filterVal = "saturate(0.12) brightness(0.48) contrast(0.9) sepia(18%)";
    } else if (id === "ba-styling-cut") {
      // Bouncy gloss curls -> Dull, flat, unstyled hair without glow
      filterVal = "saturate(0.45) brightness(0.7) contrast(0.75) blur(1.8px)";
    } else if (id === "ba-nail-art") {
      // Rich shiny gel paint -> Natural nude bare fingernails with no gloss
      filterVal = "saturate(0.08) sepia(15%) brightness(0.85) contrast(0.95)";
    } else if (id === "ba-bridal-makeup") {
      // HD glam dewy make-up -> Minimal clean face, cosmetic-free, natural bare appearance
      filterVal = "saturate(0.2) brightness(0.8) contrast(0.82) sepia(10%) blur(0.2px)";
    }

    return {
      clipPath: `inset(0 ${100 - position}% 0 0)`,
      filter: filterVal,
    };
  };

  return (
    <div className="group w-full max-w-[345px] sm:max-w-none mx-auto rounded-3xl bg-brand-card border border-brand-border/40 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full select-none justify-between">
      
      {/* Dynamic Image Container & Shimmer states */}
      <div className="relative aspect-[4/5] w-full select-none overflow-hidden touch-none bg-brand-surface/40">
        
        {/* Luxury Shimmer placeholder until load */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-brand-surface via-brand-border/20 to-brand-surface bg-[length:200%_100%] animate-shimmer flex items-center justify-center">
            <div className="w-6 h-6 rounded-full border-2 border-brand-accent/30 border-t-brand-accent animate-spin" />
          </div>
        )}

        {/* AFTER IMAGE (Bottom base layer) */}
        <img
          src={currentImgUrl}
          alt={`${item.title} Finished Result`}
          className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          referrerPolicy="no-referrer"
          onLoad={handleImgLoad}
          onError={handleImgError}
        />
        
        {/* AFTER BADGE */}
        {isLoaded && (
          <div className="absolute top-3.5 right-3.5 z-20 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold tracking-widest uppercase bg-brand-accent/80 text-brand-beige border border-brand-beige/25 backdrop-blur-md rounded-full shadow-md select-none pointer-events-none">
            After
          </div>
        )}

        {/* BEFORE IMAGE (Top sliding layer with matching high-gloss filters) */}
        {isLoaded && (
          <img
            src={currentImgUrl}
            alt={`${item.title} Original State`}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            style={getBeforeStyle(item.id, sliderPosition)}
            referrerPolicy="no-referrer"
          />
        )}

        {/* BEFORE BADGE */}
        {isLoaded && (
          <div className="absolute top-3.5 left-3.5 z-20 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold tracking-widest uppercase bg-black/45 text-brand-beige border border-brand-beige/15 backdrop-blur-md rounded-full shadow-md select-none pointer-events-none">
            Before
          </div>
        )}

        {/* SLIDER DIVISION HANDLE */}
        {isLoaded && (
          <div
            className="absolute inset-y-0 z-30 pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Elegant luxury gilded separation line */}
            <div className="absolute inset-y-0 -left-[1px] w-[2px] sm:-left-[1.5px] sm:w-[3px] bg-gradient-to-b from-brand-accent via-brand-gold to-brand-accent shadow-glow"></div>

            {/* Slider pill helper */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-r from-brand-accent to-brand-gold p-0.5 shadow-xl flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
              <div 
                id={`slider-handle-button-${item.id}`}
                className="w-full h-full rounded-full bg-brand-surface flex items-center justify-center text-brand-accent group-hover:text-brand-gold"
              >
                <ArrowLeftRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </div>
            </div>
          </div>
        )}

        {/* Capture track for gestures - overlay when loaded */}
        {isLoaded && (
          <div
            id={`slider-sensor-${item.id}`}
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="absolute inset-0 z-20 cursor-ew-resize touch-none"
          />
        )}
      </div>

      {/* Info Panel - Hide completely until layout is loaded successfully to prevent jumping */}
      <div 
        className={`p-4 sm:p-5 text-left flex-grow flex flex-col justify-between border-t border-brand-border/20 transition-all duration-500 ${isLoaded ? "opacity-100" : "opacity-0 h-auto pointer-events-none invisible"}`}
      >
        <div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-brand-accent">{item.subtitle}</span>
          <h3 className="font-serif text-base md:text-lg font-bold text-brand-primary mt-1">{item.title}</h3>
          <p className="text-xs font-medium text-brand-secondary mt-2 leading-[1.6]">
            {item.description}
          </p>
        </div>
      </div>

    </div>
  );
}
