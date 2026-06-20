import React, { useState } from "react";
import { Calendar, Phone, MapPin, Clock, Instagram, Facebook, MessageSquare, Sparkles, CheckCircle, ShieldCheck } from "lucide-react";
import { SALON_CONFIG, SERVICES_DATA } from "../config";

interface BookingFormProps {
  bookingRef?: React.RefObject<HTMLDivElement | null>;
}

export default function BookingForm({ bookingRef }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<{
    bookingId: string;
    date: string;
    time: string;
    serviceName: string;
  } | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Guest name is required";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^[0-9+\s-]{10,15}$/.test(formData.phone.trim())) {
      tempErrors.phone = "Specify a valid phone number (10-12 digits)";
    }
    if (!formData.service) tempErrors.service = "Select a signature service";
    if (!formData.date) tempErrors.date = "Please select a preferred date";
    if (!formData.time) tempErrors.time = "Please pick an hour slot";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate database callback response
    setTimeout(() => {
      setIsSubmitting(false);
      const chosenService = SERVICES_DATA.find((s) => s.id === formData.service)?.title || formData.service;
      const randomId = "HG-" + Math.floor(100000 + Math.random() * 900000);
      
      setSuccessData({
        bookingId: randomId,
        date: formData.date,
        time: formData.time,
        serviceName: chosenService,
      });

      // Clear form
      setFormData({
        name: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        notes: "",
      });
    }, 1500);
  };

  return (
    <section ref={bookingRef} id="booking" className="py-16 md:py-20 bg-brand-bg relative overflow-hidden select-none">
      
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel - The Booking Form */}
          <div className="lg:col-span-7 max-w-[345px] lg:max-w-none mx-auto w-full bg-brand-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 border border-brand-border/40 shadow-xl relative overflow-hidden flex flex-col justify-center">
            
            {/* Shimmer line top */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-accent via-pink-400 to-brand-gold"></div>

            {!successData ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Section Header Inside Panel */}
                <div className="text-left mb-6">
                  <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Book Your Chair
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary mt-1">
                    Reserve Luxury
                  </h3>
                  <p className="text-xs text-brand-secondary font-medium leading-[1.6] mt-1.5">
                    Fill out the form below. Our concierge team will reach out within 15 minutes to confirm.
                  </p>
                </div>

                {/* Name */}
                <div className="text-left">
                  <label htmlFor="name-input" className="block text-xs font-bold tracking-widest uppercase text-brand-primary mb-2">
                    Full Name
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Priyanjali Sen"
                    className={`w-full px-4 py-3 rounded-xl bg-brand-bg/60 border ${
                      errors.name ? "border-red-400 focus:ring-red-400" : "border-brand-border/80 focus:ring-brand-accent"
                    } text-brand-primary placeholder-brand-secondary/50 font-sans text-sm focus:outline-none focus:ring-1.5 transition-all`}
                  />
                  {errors.name && <p className="text-red-500 text-[10px] uppercase font-bold mt-1 tracking-wider">{errors.name}</p>}
                </div>

                {/* Phone & Service Dropdown (2-Column Grid on desktop) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone-input" className="block text-xs font-bold tracking-widest uppercase text-brand-primary mb-2">
                      WhatsApp/Phone
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 XXXXX XXXXX"
                      className={`w-full px-4 py-3 rounded-xl bg-brand-bg/60 border ${
                        errors.phone ? "border-red-400 focus:ring-red-400" : "border-brand-border/80 focus:ring-brand-accent"
                      } text-brand-primary placeholder-brand-secondary/50 font-sans text-sm focus:outline-none focus:ring-1.5 transition-all`}
                    />
                    {errors.phone && <p className="text-red-500 text-[10px] uppercase font-bold mt-1 tracking-wider">{errors.phone}</p>}
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="service-select" className="block text-xs font-bold tracking-widest uppercase text-brand-primary mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service-select"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl bg-brand-bg/60 border ${
                        errors.service ? "border-red-400 focus:ring-red-400" : "border-brand-border/80 focus:ring-brand-accent"
                      } text-brand-primary font-sans text-sm focus:outline-none focus:ring-1.5 transition-all outline-none`}
                    >
                      <option value="">Select a service...</option>
                      {SERVICES_DATA.map((service) => (
                        <option key={service.id} value={service.id} className="bg-brand-card">
                          {service.title} (Starts from ₹{service.priceStart})
                        </option>
                      ))}
                    </select>
                    {errors.service && <p className="text-red-500 text-[10px] uppercase font-bold mt-1 tracking-wider">{errors.service}</p>}
                  </div>
                </div>

                {/* Date & Time (2-Column Grid on desktop) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  {/* Date */}
                  <div>
                    <label htmlFor="date-input" className="block text-xs font-bold tracking-widest uppercase text-brand-primary mb-2">
                      Preferred Date
                    </label>
                    <input
                      id="date-input"
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split("T")[0]}
                      className={`w-full px-4 py-3 rounded-xl bg-brand-bg/60 border ${
                        errors.date ? "border-red-400 focus:ring-red-400" : "border-brand-border/80 focus:ring-brand-accent"
                      } text-brand-primary font-sans text-sm focus:outline-none focus:ring-1.5 transition-all outline-none`}
                    />
                    {errors.date && <p className="text-red-500 text-[10px] uppercase font-bold mt-1 tracking-wider">{errors.date}</p>}
                  </div>

                  {/* Time slot picker */}
                  <div>
                    <label htmlFor="time-select" className="block text-xs font-bold tracking-widest uppercase text-brand-primary mb-2">
                      Preferred Hour Slot
                    </label>
                    <select
                      id="time-select"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl bg-brand-bg/60 border ${
                        errors.time ? "border-red-400 focus:ring-red-400" : "border-brand-border/80 focus:ring-brand-accent"
                      } text-brand-primary font-sans text-sm focus:outline-none focus:ring-1.5 transition-all outline-none`}
                    >
                      <option value="">Select an hour slot...</option>
                      <option value="10:00 AM" className="bg-brand-card">10:00 AM - Morning Slot</option>
                      <option value="11:30 AM" className="bg-brand-card">11:30 AM - Late Morning</option>
                      <option value="01:00 PM" className="bg-brand-card">01:00 PM - Mid-Day Slot</option>
                      <option value="02:30 PM" className="bg-brand-card">02:30 PM - Afternoon Glow</option>
                      <option value="04:00 PM" className="bg-brand-card">04:00 PM - Late Afternoon</option>
                      <option value="05:30 PM" className="bg-brand-card">05:30 PM - High Tea Session</option>
                      <option value="07:00 PM" className="bg-brand-card">07:00 PM - Evening Luxury</option>
                    </select>
                    {errors.time && <p className="text-red-500 text-[10px] uppercase font-bold mt-1 tracking-wider">{errors.time}</p>}
                  </div>
                </div>

                {/* Custom Notes */}
                <div className="text-left">
                  <label htmlFor="notes-textarea" className="block text-xs font-bold tracking-widest uppercase text-brand-primary mb-2">
                    Special requests or beauty goals
                  </label>
                  <textarea
                    id="notes-textarea"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="e.g. Need balayage color consult, sensitive scalp skincare, champagne option description..."
                    className="w-full px-4 py-3 rounded-xl bg-brand-bg/60 border border-brand-border/80 focus:ring-brand-accent text-brand-primary placeholder-brand-secondary/50 font-sans text-sm focus:outline-none focus:ring-1.5 transition-all resize-none"
                  ></textarea>
                </div>

                {/* Submit button with pulse and spinner */}
                <button
                  id="confirm-booking-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full text-xs font-bold tracking-widest text-brand-beige uppercase bg-gradient-to-r from-brand-accent to-brand-gold shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 glow-pulse flex items-center justify-center gap-2 cursor-pointer border-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-brand-beige" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Procuring slot...
                    </span>
                  ) : (
                    "Confirm Booking Request"
                  )}
                </button>
              </form>
            ) : (
              /* Success Receipts layout */
              <div id="booking-success-vibe" className="text-center py-8 space-y-6 animate-scale-up">
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/40 text-green-500 mx-auto flex items-center justify-center shadow-md">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-black text-brand-primary">
                    Ritual Reserved!
                  </h3>
                  <p className="text-sm text-brand-secondary font-light mt-2 max-w-sm mx-auto leading-relaxed">
                    Check your phone. Registration code <span className="font-mono font-bold text-brand-accent">{successData.bookingId}</span> has been provisionally saved. Our concierge team is validating.
                  </p>
                </div>

                {/* Receipt fields */}
                <div className="max-w-md mx-auto bg-brand-bg/60 border border-brand-border rounded-2xl p-5 text-left divide-y divide-brand-border/40 font-sans space-y-3.5">
                  <div className="flex justify-between items-center text-sm pt-0">
                    <span className="text-xs text-brand-secondary font-bold uppercase tracking-wide">Appointment ID</span>
                    <span className="font-mono font-bold text-brand-primary text-base">{successData.bookingId}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-3.5">
                    <span className="text-xs text-brand-secondary font-bold uppercase tracking-wide">Signature Treatment</span>
                    <span className="font-medium text-brand-primary">{successData.serviceName}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-3.5">
                    <span className="text-xs text-brand-secondary font-bold uppercase tracking-wide">Desired Date</span>
                    <span className="font-medium text-brand-primary">
                      {new Date(successData.date).toLocaleDateString("en-IN", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-3.5">
                    <span className="text-xs text-brand-secondary font-bold uppercase tracking-wide">Hour Slot</span>
                    <span className="font-medium text-brand-accent font-mono bg-brand-surface py-0.5 px-2 rounded-md border border-brand-border">{successData.time}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 text-[10px] text-green-600 dark:text-green-400 font-bold uppercase tracking-widest py-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Complimentary refreshments are pre-registered copy</span>
                </div>

                <button
                  id="reset-booking-btn"
                  onClick={() => setSuccessData(null)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold tracking-widest text-brand-accent hover:bg-brand-surface border border-brand-accent/40 uppercase transition-all cursor-pointer"
                >
                  Book another session
                </button>
              </div>
            )}
          </div>

          {/* Right panel - Contact details / Interactive map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 sm:gap-8 text-left max-w-[345px] lg:max-w-none mx-auto w-full">
            
            {/* Info Box */}
            <div className="bg-brand-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-brand-border/40 shadow-xl space-y-5 sm:space-y-6">
              <h4 className="font-serif text-lg sm:text-xl font-bold text-brand-primary">
                The Luxury Lounge
              </h4>
              <div className="w-8 h-0.5 bg-gradient-to-r from-brand-accent to-brand-gold rounded-full"></div>

              {/* Detail Items */}
              <div className="space-y-3.5 sm:space-y-4 font-sans text-xs sm:text-sm text-brand-secondary">
                {/* Location */}
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <MapPin className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-brand-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-brand-primary">Address</p>
                    <p className="font-light leading-relaxed text-[11px] sm:text-xs mt-1">{SALON_CONFIG.address}</p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-2.5 sm:gap-3 border-t border-brand-border/30 pt-3.5 sm:pt-4">
                  <Phone className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-brand-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-brand-primary">Phone Concierge</p>
                    <p className="font-light text-[11px] sm:text-xs mt-1">
                      <a href={`tel:${SALON_CONFIG.phoneNumberRaw}`} className="hover:text-brand-accent underline transition-colors">
                        {SALON_CONFIG.phone}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Hours of Operation */}
                <div className="flex items-start gap-2.5 sm:gap-3 border-t border-brand-border/30 pt-3.5 sm:pt-4">
                  <Clock className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-brand-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-brand-primary">Lounge Hours</p>
                    <div className="font-light text-[11px] sm:text-xs mt-1 space-y-1">
                      <p>{SALON_CONFIG.hours.weekdays}</p>
                      <p>{SALON_CONFIG.hours.saturdays}</p>
                      <p>{SALON_CONFIG.hours.sundays}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels with hover glows */}
              <div className="border-t border-brand-border/30 pt-4 sm:pt-6 flex items-center gap-3 sm:gap-4">
                <span className="text-[10px] sm:text-xs font-bold text-brand-primary uppercase tracking-wider">Follow Us:</span>
                
                {/* Instagram */}
                <a
                  id="contact-instagram-icon"
                  href={SALON_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8.5 h-8.5 sm:w-10 sm:h-10 rounded-full border border-brand-border bg-brand-bg hover:bg-brand-surface text-brand-secondary hover:text-brand-accent shadow-sm flex items-center justify-center hover:scale-105 active:scale-95 transition-all shrink-0"
                  aria-label="Instagram Page"
                >
                  <Instagram className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                </a>

                {/* Facebook */}
                <a
                  id="contact-facebook-icon"
                  href={SALON_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8.5 h-8.5 sm:w-10 sm:h-10 rounded-full border border-brand-border bg-brand-bg hover:bg-brand-surface text-brand-secondary hover:text-brand-accent shadow-sm flex items-center justify-center hover:scale-105 active:scale-95 transition-all shrink-0"
                  aria-label="Facebook Page"
                >
                  <Facebook className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                </a>

                {/* WhatsApp */}
                <a
                  id="contact-whatsapp-icon"
                  href={SALON_CONFIG.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8.5 h-8.5 sm:w-10 sm:h-10 rounded-full border border-brand-border bg-brand-bg hover:bg-brand-surface text-brand-secondary hover:text-brand-accent shadow-sm flex items-center justify-center hover:scale-105 active:scale-95 transition-all shrink-0"
                  aria-label="WhatsApp Active Link"
                >
                  <MessageSquare className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                </a>
              </div>
            </div>

            {/* Embedded Active Map placeholder */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border/40 bg-brand-card shadow-xl h-48 sm:h-56 w-full select-none">
              <iframe
                title="High Gloss Location Map"
                src={SALON_CONFIG.mapsIframeUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
