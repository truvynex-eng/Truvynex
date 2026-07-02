import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Star, MessageCircle } from "lucide-react";
import { WHY_CHOOSE, JOURNEY, GOOGLE_REVIEWS } from "./data";

function Overline({ children, dark = false }) {
  return (
    <div className={`inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold ${dark ? "text-gold" : "text-[#AA8C2C]"}`}>
      <span className={`w-8 h-px ${dark ? "bg-gold" : "bg-[#AA8C2C]"}`} />
      {children}
    </div>
  );
}

/* --------------- WHY CHOOSE --------------- */
export function WhyChooseSection({ onCtaClick }) {
  return (
    <section id="why" className="relative py-24 md:py-32 bg-white" data-testid="why-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <Overline>Why Choose Truvynex</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-[#0A192F] leading-[1.02] tracking-tight text-balance max-w-2xl">
              Why Businesses <span className="italic gold-gradient-text">Trust TRUVYNEX.</span>
            </h2>
          </div>
          <p className="text-[#4B5563] max-w-md">
            Ten reasons ambitious founders and business owners choose Truvynex as their long-term partner across healthcare, AI and education.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {WHY_CHOOSE.map((c, i) => {
            const Icon = Icons[c.icon] || Icons.Sparkles;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="card-premium rounded-2xl p-6 group h-full flex flex-col"
                data-testid={`why-card-${i}`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#F2E8C6] text-[#0A192F] grid place-items-center group-hover:bg-[#0A192F] group-hover:text-gold transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-2xl text-[#0A192F]/15 group-hover:text-[#AA8C2C]/40 transition-colors">0{i + 1 > 9 ? i + 1 : "0" + (i + 1)}</span>
                </div>
                <div className="mt-5 font-display text-xl text-[#0A192F] leading-snug">{c.title}</div>
                <div className="mt-2 text-sm text-[#4B5563] leading-relaxed">{c.desc}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-3">
          <button onClick={onCtaClick} className="btn-gold rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]" data-testid="why-cta">
            Talk To Expert
          </button>
          <span className="text-sm text-[#4B5563]">Response within 24 hours from a business consultant.</span>
        </div>
      </div>
    </section>
  );
}

/* --------------- JOURNEY / TIMELINE --------------- */
export function JourneySection() {
  return (
    <section id="journey" className="relative py-24 md:py-32 bg-[#F8F9FA] overflow-hidden" data-testid="journey-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mb-16">
          <Overline>Our Journey</Overline>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-[#0A192F] leading-[1.02] tracking-tight text-balance">
            From 2022 to a national <span className="italic gold-gradient-text">strategic partner network.</span>
          </h2>
          <p className="mt-5 text-[#4B5563] text-lg font-light max-w-2xl">
            Four years of quiet product-building, pilots and partner conversations — before opening the doors nationally.
          </p>
        </div>

        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent" />

          <div className="space-y-10 md:space-y-14">
            {JOURNEY.map((step, i) => {
              const isRight = i % 2 === 1;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5 }}
                  className={`relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-14 items-center ${isRight ? "md:[&>div:nth-child(1)]:order-2" : ""}`}
                  data-testid={`journey-step-${i}`}
                >
                  {/* Node */}
                  <div className={`absolute left-5 md:left-1/2 top-4 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-gold ring-4 ring-[#F8F9FA] border border-[#AA8C2C] shadow-[0_0_0_8px_rgba(212,175,55,0.12)]`} />

                  {/* Card */}
                  <div className={`card-premium rounded-2xl p-6 md:p-7 ${isRight ? "md:text-left md:pl-10" : "md:text-right md:pr-10"}`}>
                    <div className="text-[10px] tracking-[0.28em] uppercase text-[#AA8C2C]">Milestone · 0{i + 1}</div>
                    <div className="mt-2 font-display text-2xl md:text-3xl text-[#0A192F] leading-tight">{step.title}</div>
                    <div className="mt-2 text-sm text-[#4B5563] leading-relaxed">{step.desc}</div>
                  </div>

                  {/* Year label */}
                  <div className={`hidden md:block ${isRight ? "text-right pr-10" : "pl-10"}`}>
                    <div className="font-display text-6xl lg:text-7xl text-[#0A192F]/10 leading-none">{step.year}</div>
                  </div>

                  {/* Mobile year */}
                  <div className="md:hidden mt-2 text-[10px] tracking-[0.28em] uppercase text-[#0A192F]/50">Year · {step.year}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------- GOOGLE REVIEWS --------------- */
export function GoogleReviewsSection() {
  return (
    <section id="google-reviews" className="relative py-24 md:py-32 bg-white" data-testid="google-reviews-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Overline>Google Reviews</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-[#0A192F] leading-tight tracking-tight max-w-xl">
              Rated <span className="italic gold-gradient-text">4.9 / 5</span> by partners across India.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white border border-[#0A192F]/10 shadow-sm grid place-items-center">
              <span className="font-display text-2xl text-[#0A192F]">G</span>
            </div>
            <div>
              <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold text-gold" />)}</div>
              <div className="text-sm text-[#4B5563] mt-0.5">Google Business Profile</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GOOGLE_REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="card-premium rounded-2xl p-6 flex flex-col"
              data-testid={`google-review-${i}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0A192F] text-gold grid place-items-center font-display">
                  {r.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-[#0A192F] font-medium">{r.name}</div>
                  <div className="text-xs text-[#4B5563]">{r.role}</div>
                </div>
                <div className="text-[10px] tracking-[0.24em] uppercase text-[#AA8C2C] font-semibold">Google</div>
              </div>
              <div className="mt-4 flex">{[...Array(r.stars)].map((_, k) => <Star key={k} className="w-4 h-4 fill-gold text-gold" />)}</div>
              <p className="mt-3 text-[#0A192F]/85 leading-relaxed text-[15px]">{r.quote}</p>
              <div className="mt-5 text-[11px] text-[#4B5563] tracking-wide">Verified review · Google Business</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------- FLOATING WHATSAPP BUTTON (opens Enquiry) --------------- */
export function FloatingWhatsApp({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      className="fixed bottom-5 sm:bottom-6 right-5 sm:right-6 z-[60] rounded-full pl-2 pr-4 py-2 flex items-center gap-2 sm:gap-3 shadow-[0_16px_40px_-10px_rgba(37,211,102,0.55)] hover:scale-[1.04] active:scale-95 transition-transform"
      style={{ background: "linear-gradient(180deg, #25D366 0%, #128C7E 100%)", color: "#fff" }}
      data-testid="whatsapp-floating"
      aria-label="Chat With Business Consultant"
    >
      <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 backdrop-blur grid place-items-center border border-white/30 relative">
        <MessageCircle className="w-5 h-5 fill-white text-white" />
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-white border-2 border-[#25D366] animate-pulse" />
      </span>
      <span className="hidden sm:flex flex-col items-start leading-tight">
        <span className="text-[9px] tracking-[0.22em] uppercase text-white/80">Live · Free</span>
        <span className="text-sm font-semibold">Chat With Business Consultant</span>
      </span>
    </motion.button>
  );
}
