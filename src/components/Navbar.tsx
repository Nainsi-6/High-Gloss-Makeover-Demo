import React, { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, Sparkles } from "lucide-react";
import { SALON_CONFIG } from "../config";

interface NavbarProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
  onOpenBooking: () => void;
}

export default function Navbar({ theme, toggleTheme, onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Packages", href: "#packages" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-bg/85 backdrop-blur-md border-b border-brand-border/40 shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo - Serif with shimmer impact */}
        <a
          id="nav-logo"
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="group flex items-center gap-1.5 focus:outline-none"
        >
          <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-brand-accent to-brand-gold p-0.5 shadow-sm">
            <span className="w-full h-full rounded-full bg-brand-bg flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 text-brand-accent group-hover:text-brand-gold transition-colors duration-300" />
            </span>
          </span>
          <span className="font-serif text-2xl md:text-3xl font-extrabold tracking-wide uppercase font-accent select-none shimmer-text">
            {SALON_CONFIG.name}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              id={`nav-link-${link.name.toLowerCase()}`}
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-semibold tracking-wide text-brand-primary dark:text-brand-secondary hover:text-brand-accent dark:hover:text-brand-accent transition-colors duration-200 relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-accent to-brand-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Light/Dark Toggle */}
          <button
            id="theme-toggler"
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-brand-border bg-brand-card hover:bg-brand-surface text-brand-primary dark:text-brand-secondary hover:text-brand-accent dark:hover:text-brand-accent transition-all duration-300 shadow-sm"
            aria-label="Toggle Theme Mode"
          >
            {theme === "light" ? (
              <Moon className="w-4.5 h-4.5" />
            ) : (
              <Sun className="w-4.5 h-4.5" />
            )}
          </button>

          {/* Book Appointment CTA */}
          <button
            id="nav-book-btn"
            onClick={onOpenBooking}
            className="relative px-6 py-2.5 rounded-full text-xs font-bold tracking-widest text-brand-beige overflow-hidden shadow-md transition-transform duration-300 hover:scale-105 active:scale-95 glow-pulse font-sans bg-gradient-to-r from-brand-accent to-brand-gold border-0 cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-1.5 uppercase">
              Book Appointment
            </span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            id="theme-toggler-mobile"
            onClick={toggleTheme}
            className="p-2 rounded-full border border-brand-border bg-brand-card hover:bg-brand-surface text-brand-primary dark:text-brand-secondary transition-all"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            id="mobile-menu-toggler"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-brand-border bg-brand-card text-brand-primary"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`fixed top-[72px] left-0 right-0 h-screen bg-brand-bg/95 backdrop-blur-xl border-t border-brand-border/40 z-40 transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <a
              id={`nav-link-mobile-${link.name.toLowerCase()}`}
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-lg font-medium text-brand-primary border-b border-brand-border/40 pb-3 hover:text-brand-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button
            id="mobile-book-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full py-3.5 rounded-full text-brand-beige font-bold tracking-widest text-sm uppercase bg-gradient-to-r from-brand-accent to-brand-gold glow-pulse shadow-md transition-all mt-4"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </nav>
  );
}
