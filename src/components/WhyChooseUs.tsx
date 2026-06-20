import { Award, Sparkles, ShieldCheck, Heart, UserCheck, Star } from "lucide-react";

export default function WhyChooseUs() {
  const USP_ITEMS = [
    {
      id: "usp-1",
      icon: Award,
      title: "Award-Winning Stylists",
      description: "Our roster is comprised of international masters, visual cosmetologists, and runway coordinators."
    },
    {
      id: "usp-2",
      icon: Sparkles,
      title: "Premium Global Products",
      description: "We work exclusively with luxurious, organic formulations (Kérastase, L'Oréal Professionnel Luxe, Olaplex) to nourish while perfecting."
    },
    {
      id: "usp-3",
      icon: ShieldCheck,
      title: "Pristine Hygienic Safety",
      description: "Medical-grade sterilization, sanitization cycles after every seating, and single-use fresh towels."
    },
    {
      id: "usp-4",
      icon: UserCheck,
      title: "Tailored consultations",
      description: "No cookie-cutter routines. We spend the initial 15 minutes mapping your facial symmetry, undertones, and hair integrity."
    }
  ];

  const STATS_DATA = [
    { value: "4.3★", label: "Average Rating", tagline: "On Google & Justdial" },
    { value: "300+", label: "Happy Regular Clients", tagline: "Weekly premium visits" },
    { value: "10+ Yrs", label: "Experience", tagline: "Fine styling mastery" },
    { value: "5000+", label: "Transformations", tagline: "Stunning visual makeovers" }
  ];

  return (
    <section id="why-choose-us" className="py-16 md:py-20 bg-brand-bg relative overflow-hidden select-none">
      
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-brand-accent/25 bg-brand-surface mb-3">
            <Heart className="w-3.5 h-3.5 text-brand-accent" />
            <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase">
              The High Gloss standard
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-primary leading-tight">
            Why{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-gold shimmer-text">
              Glow
            </span>{" "}
            With Us?
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-accent to-brand-gold mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Highlight Blocks - Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {USP_ITEMS.map((usp, index) => {
            const Icon = usp.icon;
            return (
              <div
                id={`usp-card-${usp.id}`}
                key={usp.id}
                className="group relative p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-brand-card border border-brand-border/40 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between max-w-[345px] sm:max-w-none mx-auto w-full"
              >
                {/* Accent glow corner */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-brand-accent/10 to-brand-gold/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-accent to-brand-gold p-0.5 shadow-md flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110">
                    <div className="w-full h-full rounded-xl bg-brand-card flex items-center justify-center text-brand-accent group-hover:text-brand-gold transition-colors">
                      <Icon className="w-5 h-5 pointer-events-none" />
                    </div>
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-brand-primary group-hover:text-brand-accent transition-colors">
                    {usp.title}
                  </h3>
                  <p className="text-sm font-medium text-brand-secondary mt-2.5 leading-[1.6]">
                    {usp.description}
                  </p>
                </div>

                {/* Aesthetic status ribbon bar */}
                <div className="w-0 h-1 bg-gradient-to-r from-brand-accent to-brand-gold absolute bottom-0 left-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* Stats bar - fully custom glassmorphism 2-column stacked layout on mobile, 4-column row on desktop */}
        <div className="relative rounded-3xl overflow-hidden border border-brand-accent/20 bg-brand-surface/40 p-1 sm:p-2">
          <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent"></div>
          
          <div className="bg-brand-card/90 rounded-[20px] px-6 py-8 md:px-8 md:py-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 text-center items-center">
            {STATS_DATA.map((stat, i) => (
              <div 
                key={i} 
                className="flex flex-col items-center justify-center p-2 lg:border-r border-brand-border/30 last:border-0"
              >
                <p className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-gold">
                  {stat.value}
                </p>
                <p className="text-xs font-bold text-brand-primary uppercase tracking-wider mt-1.5">{stat.label}</p>
                <p className="text-[10px] text-brand-secondary font-semibold tracking-wide mt-0.5">{stat.tagline}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
