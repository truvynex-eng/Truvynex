import { motion } from "framer-motion";
import { Play, ArrowRight, Download, ChevronDown } from "lucide-react";
import { HERO_VIDEO, HERO_POSTER, COMPANY } from "./data";

export default function Hero({ onCtaClick, onWatchClick }) {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#0A192F]" data-testid="hero-section">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-70"
        src={HERO_VIDEO}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A192F]/85 via-[#0A192F]/55 to-[#0A192F]/95" />
      <div className="absolute inset-0 grid-lines opacity-30" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Corner metadata */}
      <div className="absolute top-24 left-6 md:left-12 hidden md:flex items-center gap-3 text-white/60 text-xs tracking-[0.28em] uppercase">
        <span className="w-8 h-px bg-gold" />
        Since 2025 · Khargone, MP
      </div>
      <div className="absolute top-24 right-6 md:right-12 hidden md:flex items-center gap-3 text-white/60 text-xs tracking-[0.28em] uppercase">
        DPIIT · Startup India
        <span className="w-8 h-px bg-gold" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 md:py-40 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-[10px] md:text-xs tracking-[0.24em] uppercase text-white/90"
            data-testid="hero-eyebrow"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            {COMPANY.name}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-6 font-display text-white text-5xl sm:text-6xl md:text-7xl lg:text-[92px] leading-[0.98] tracking-[-0.02em] text-balance"
            data-testid="hero-headline"
          >
            Building The Future <br className="hidden md:block" />
            Through <span className="gold-gradient-text italic">Innovation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-6 max-w-2xl text-white/75 text-lg md:text-xl font-light leading-relaxed"
            data-testid="hero-subheadline"
          >
            TRUVYNEX PRIVATE LIMITED is creating innovative business opportunities across
            <span className="text-white"> Healthcare</span>,
            <span className="text-white"> Artificial Intelligence</span> and
            <span className="text-white"> Education</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={onCtaClick}
              className="btn-gold rounded-full pl-6 pr-2 py-2 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em]"
              data-testid="hero-cta-primary"
            >
              Become Strategic Partner
              <span className="w-9 h-9 rounded-full bg-[#0A192F] text-gold grid place-items-center">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
            <button
              onClick={onCtaClick}
              className="rounded-full border border-white/25 text-white/90 hover:text-[#0A192F] hover:bg-white transition-colors px-5 py-3 text-sm font-medium tracking-wide inline-flex items-center gap-2"
              data-testid="hero-cta-profile"
            >
              <Download className="w-4 h-4" /> Download Company Profile
            </button>
            <button
              onClick={onWatchClick}
              className="rounded-full text-white/85 hover:text-white px-3 py-2 text-sm font-medium tracking-wide inline-flex items-center gap-2 group"
              data-testid="hero-cta-watch"
            >
              <span className="w-10 h-10 rounded-full glass-dark grid place-items-center group-hover:bg-white/15">
                <Play className="w-4 h-4 fill-white" />
              </span>
              Watch Corporate Video
            </button>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl"
          >
            {[
              { k: "3", v: "Flagship Brands" },
              { k: "₹3L+", v: "Entry Investment" },
              { k: "100%", v: "Territory Exclusivity" },
              { k: "24/7", v: "Partner Support" },
            ].map((s, i) => (
              <div key={i} className="border-l border-white/15 pl-4">
                <div className="font-display text-3xl md:text-4xl text-white">{s.k}</div>
                <div className="text-white/60 text-[11px] tracking-[0.22em] uppercase mt-1">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60" data-testid="hero-scroll-indicator">
        <div className="w-6 h-10 rounded-full border border-white/30 relative overflow-hidden">
          <span className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-2 rounded-full bg-gold animate-scroll-hint" />
        </div>
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className="w-3 h-3 -mt-1" />
      </div>
    </section>
  );
}
