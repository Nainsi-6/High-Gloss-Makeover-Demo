import React from "react";
import { Sparkles, MapPin, Phone, Mail, Instagram, Facebook, MessageSquare, Heart } from "lucide-react";
import { SALON_CONFIG } from "../config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-brand-card/30 border-t border-brand-border/40 select-none">
      
      {/* Gilded gradient line immediately above footer */}
      <div className="w-full h-1 bg-gradient-to-r from-brand-accent via-pink-400 to-brand-gold"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-left">
          
          {/* Column 1 - Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <a
              id="footer-logo"
              href="#home"
              onClick={(e) => handleLinkClick(e, "#home")}
              className="inline-flex items-center gap-1.5 focus:outline-none group"
            >
              <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-brand-accent to-brand-gold p-0.5 shadow-sm">
                <span className="w-full h-full rounded-full bg-brand-bg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-brand-accent group-hover:text-brand-gold transition-colors duration-300" />
                </span>
              </span>
              <span className="font-serif text-2xl font-black tracking-wide uppercase shimmer-text">
                {SALON_CONFIG.name}
              </span>
            </a>
            
            <p className="text-sm font-light text-brand-secondary max-w-sm leading-relaxed font-sans mt-3">
              Where Beauty Meets Brilliance. Experience premium luxury haircare, bespoke wedding makeover procedures, and restorative hydration facials in the heart of Bangalore.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                id="footer-social-instagram"
                href={SALON_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-brand-border bg-brand-card hover:bg-brand-surface text-brand-secondary hover:text-brand-accent shadow-sm flex items-center justify-center transition-all"
                aria-label="Instagram Lookbook"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                id="footer-social-facebook"
                href={SALON_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-brand-border bg-brand-card hover:bg-brand-surface text-brand-secondary hover:text-brand-accent shadow-sm flex items-center justify-center transition-all"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                id="footer-social-whatsapp"
                href={SALON_CONFIG.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-brand-border bg-brand-card hover:bg-brand-surface text-brand-secondary hover:text-brand-accent shadow-sm flex items-center justify-center transition-all"
                aria-label="WhatsApp Active"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick links */}
          <div className="md:col-span-3 space-y-4 font-sans">
            <h4 className="font-serif text-base font-bold text-brand-primary uppercase tracking-widest">
              Lounge Explorer
            </h4>
            <div className="w-8 h-0.5 bg-brand-accent rounded-full mb-4"></div>
            
            <ul className="space-y-3.5 text-sm text-brand-secondary">
              <li>
                <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="hover:text-brand-accent font-light transition-colors">
                  Welcome Lobby
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="hover:text-brand-accent font-light transition-colors">
                  Signature Treatments
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleLinkClick(e, "#gallery")} className="hover:text-brand-accent font-light transition-colors">
                  Transformed Looks
                </a>
              </li>
              <li>
                <a href="#reviews" onClick={(e) => handleLinkClick(e, "#reviews")} className="hover:text-brand-accent font-light transition-colors">
                  Guest Testimonials
                </a>
              </li>
              <li>
                <a href="#packages" onClick={(e) => handleLinkClick(e, "#packages")} className="hover:text-brand-accent font-light transition-colors">
                  Exclusive Packages
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Contact details */}
          <div className="md:col-span-4 space-y-4 font-sans text-sm text-brand-secondary">
            <h4 className="font-serif text-base font-bold text-brand-primary uppercase tracking-widest">
              Get In Touch
            </h4>
            <div className="w-8 h-0.5 bg-brand-accent rounded-full mb-4"></div>

            <ul className="space-y-4 font-light text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{SALON_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <a href={`tel:${SALON_CONFIG.phoneNumberRaw}`} className="hover:text-brand-accent underline transition-colors">
                  {SALON_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <a href={`mailto:${SALON_CONFIG.email}`} className="hover:text-brand-accent underline transition-colors">
                  {SALON_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider above Copyright */}
        <div className="w-full h-px bg-brand-border/40 my-10"></div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-brand-secondary font-bold">
          <p>© 2025 High Gloss Beauty Salon. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 fill-brand-accent text-brand-accent animate-pulse" /> for Bangalore's Elite
          </p>
        </div>
      </div>
    </footer>
  );
}
