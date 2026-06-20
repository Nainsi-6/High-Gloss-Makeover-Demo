import { useState, useEffect, useRef } from "react";
import { ArrowUp, Sparkles, MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import BeforeAfter from "./components/BeforeAfter";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import InstagramGrid from "./components/InstagramGrid";
import Pricing from "./components/Pricing";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import { SALON_CONFIG } from "./config";

export default function App() {
  // Theme state synced with localStorage
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme-gloss");
    return saved === "dark" || saved === "light" ? saved : "light";
  });

  const [showScrollTop, setShowScrollTop] = useState(false);
  const bookingFormRef = useRef<HTMLDivElement | null>(null);

  // Apply theme class to document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme-gloss", theme);
  }, [theme]);

  // Monitor scroll for Scroll-to-Top trigger
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Scroll smoothly to target Booking component
  const handleScrollToBooking = () => {
    if (bookingFormRef.current) {
      const positionOffset = bookingFormRef.current.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: positionOffset,
        behavior: "smooth",
      });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-primary selection:bg-brand-accent/30 selection:text-brand-accent transition-colors duration-400">
      
      {/* Navbar with callbacks */}
      <Navbar theme={theme} toggleTheme={toggleTheme} onOpenBooking={handleScrollToBooking} />

      {/* Main Page Layout */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero onOpenBooking={handleScrollToBooking} />

        {/* 2. Services Section */}
        <Services onOpenBooking={handleScrollToBooking} />

        {/* 3. Interactive Before & After Scopes */}
        <BeforeAfter />

        {/* 4. Why Choose Us / Bento blocks */}
        <WhyChooseUs />

        {/* 5. Pricing / Bundled Services Teaser */}
        <Pricing onOpenBooking={handleScrollToBooking} />

        {/* 6. Guest Testimonials Auto Scroll Carousel */}
        <Testimonials />

        {/* 7. Gallery Instagram Lookbook */}
        <InstagramGrid />

        {/* 8. Booking Form with Live Receipt Success Data */}
        <BookingForm bookingRef={bookingFormRef} />
      </main>

      {/* 9. Footing Elements */}
      <Footer />

      {/* FLOATING ACTION CHANNELS (WhatsApp chat link & Scroll-to-Top) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 scale-90 sm:scale-100">
        
        {/* WhatsApp Float Chat Bubble */}
        <a
          id="whatsapp-floating-bubble"
          href={SALON_CONFIG.socials.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none relative"
          aria-label="Chat over WhatsApp"
        >
          <MessageCircle className="w-6.5 h-6.5" />
          
          {/* Pulse Ripple indicator */}
          <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping -z-10 group-hover:bg-green-600/40"></span>
          
          <span className="absolute right-15 bg-white text-black font-sans text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl border border-neutral-100 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            Glow Concierge
          </span>
        </a>

        {/* Back to Top */}
        <button
          id="scroll-to-top"
          onClick={handleScrollToTop}
          className={`w-13 h-13 rounded-full border border-brand-border bg-brand-card text-brand-accent hover:text-brand-gold shadow-xl flex items-center justify-center transition-all duration-500 hover:scale-110 active:scale-95 focus:outline-none cursor-pointer ${
            showScrollTop ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none translate-y-6"
          }`}
          aria-label="Scroll Back To Top"
        >
          <ArrowUp className="w-5.5 h-5.5" />
        </button>
      </div>

    </div>
  );
}
