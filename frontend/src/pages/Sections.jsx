import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowUpRight, Check, Sparkles, Target, Eye, Compass } from "lucide-react";
import { TRUST_CARDS, BRANDS, PARTNERSHIP_BENEFITS, INVESTMENT_TIERS } from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.06, ease: "easeOut" } }),
};

function Overline({ children, dark = false }) {
  return (
    <div className={`inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold ${dark ? "text-gold" : "text-[#AA8C2C]"}`}>
      <span className={`w-8 h-px ${dark ? "bg-gold" : "bg-[#AA8C2C]"}`} />
      {children}
    </div>
  );
}

/* --------------- ABOUT --------------- */
export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-white" data-testid="about-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <Overline>About the Company</Overline>
            <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl text-[#0A192F] leading-[1.02] tracking-tight text-balance">
              A new-generation Indian enterprise, engineered for the next decade.
            </h2>
            <p className="mt-6 text-[#4B5563] text-base md:text-lg font-light leading-relaxed max-w-md">
              Truvynex builds ventures at the intersection of Healthcare, Artificial Intelligence and Education —
              partnering with entrepreneurs across India to scale future-ready businesses in their own cities.
            </p>
            <div className="mt-8 divider-gold w-24" />
          </div>

          <div className="lg:col-span-7 space-y-6">
            {[
              { t: "Our Story", d: "Founded in 2025 and headquartered in Khargone, Madhya Pradesh, Truvynex is building three flagship brands — HELP24, HealMe Micro Clinic and NexAILab — that solve everyday problems with tomorrow's technology.", icon: Sparkles },
              { t: "Our Mission", d: "To democratize access to quality healthcare, future skills and applied AI — through a nationwide network of strategic partners who own their local market.", icon: Target },
              { t: "Our Vision", d: "To become India's most trusted platform for high-integrity, technology-driven business partnerships across health and education.", icon: Eye },
              { t: "Our Values", d: "Integrity · Innovation · Long-term thinking · Partner-first culture · Data-driven decisions · Continuous improvement.", icon: Compass },
              { t: "Leadership & Philosophy", d: "A founding team obsessed with product quality, unit economics and the success of every partner. We build businesses we would proudly own ourselves.", icon: Sparkles },
              { t: "Innovation & Future Growth", d: "Backed by DPIIT recognition, Truvynex is investing in AI-first infrastructure, micro-clinic networks and school partnerships that compound over years — not quarters.", icon: Target },
            ].map((row, i) => (
              <motion.div
                key={row.t}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="card-premium rounded-2xl p-6 md:p-7 flex gap-5"
              >
                <div className="shrink-0 w-11 h-11 rounded-xl bg-[#F2E8C6] text-[#0A192F] grid place-items-center">
                  <row.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] tracking-[0.24em] uppercase text-[#AA8C2C]">{row.t}</div>
                  <div className="mt-1.5 text-[#0A192F] text-lg md:text-xl font-medium leading-snug">{row.d}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------- TRUST --------------- */
export function TrustSection() {
  return (
    <section id="trust" className="relative py-24 bg-[#F8F9FA]" data-testid="trust-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <Overline>Why Businesses Trust Truvynex</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-[#0A192F] leading-tight tracking-tight max-w-xl">
              A registered, recognized and <span className="italic">future-forward</span> enterprise.
            </h2>
          </div>
          <p className="text-[#4B5563] max-w-md">
            Every credential below is a signal of long-term seriousness — the same signals institutional investors and partners look for.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {TRUST_CARDS.map((c, i) => {
            const Icon = Icons[c.icon] || Icons.Check;
            return (
              <motion.div
                key={c.title}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="card-premium rounded-2xl p-6 group"
                data-testid={`trust-card-${i}`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#0A192F] text-gold grid place-items-center group-hover:bg-gold group-hover:text-[#0A192F] transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="mt-5 font-display text-xl text-[#0A192F] leading-tight">{c.title}</div>
                <div className="mt-2 text-sm text-[#4B5563] leading-relaxed">{c.note}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------- BRANDS --------------- */
export function BrandsSection({ onCtaClick, onWatchVideo }) {
  return (
    <section id="brands" className="relative py-24 md:py-32 bg-white" data-testid="brands-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mb-16">
          <Overline>Our Flagship Brands</Overline>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-[#0A192F] leading-[1.02] tracking-tight text-balance">
            Three ventures. <span className="italic gold-gradient-text">One conviction.</span>
          </h2>
          <p className="mt-5 text-[#4B5563] text-lg font-light max-w-2xl">
            Each brand is designed to be a category-defining business in its city — sharing a common backbone of technology, training and trust.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {BRANDS.map((b, i) => (
            <motion.article
              key={b.id}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className={`relative rounded-3xl overflow-hidden card-premium flex flex-col ${i === 1 ? "lg:translate-y-6" : ""}`}
              data-testid={`brand-card-${b.id}`}
            >
              <div className="relative h-60 overflow-hidden">
                <img src={b.image} alt={b.name} className="w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-[1.06]" loading="lazy" />
                <div className={`absolute inset-0 bg-gradient-to-t ${b.accent} opacity-70`} />
                <div className="absolute top-4 left-4 text-[10px] tracking-[0.28em] uppercase text-gold">Brand · 0{i + 1}</div>
                {b.video && (
                  <button
                    onClick={() => onWatchVideo && onWatchVideo(b.video)}
                    className="absolute bottom-4 right-4 rounded-full bg-white/95 text-[#0A192F] px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-1.5 hover:bg-gold"
                    data-testid={`brand-watch-${b.id}`}
                  >
                    <PlayIcon /> Watch Video
                  </button>
                )}
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <div className="font-display text-3xl text-[#0A192F] leading-tight">{b.name}</div>
                <div className="text-[#AA8C2C] text-sm tracking-[0.14em] uppercase mt-1">{b.subtitle}</div>
                <div className="mt-4 text-[#4B5563] leading-relaxed">{b.desc}</div>
                <ul className="mt-5 space-y-2">
                  {b.features.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-[#0A192F]/85">
                      <Check className="w-4 h-4 text-[#AA8C2C]" /> {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-[#0A192F]/8 flex flex-wrap gap-2">
                  <button onClick={onCtaClick} className="btn-outline-navy rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em]" data-testid={`brand-learn-${b.id}`}>
                    Learn More
                  </button>
                  <button onClick={onCtaClick} className="btn-gold rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em]" data-testid={`brand-opportunity-${b.id}`}>
                    Business Opportunity
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlayIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="inline-block"><path d="M8 5v14l11-7z"/></svg>;
}

/* --------------- STRATEGIC PARTNERSHIP --------------- */
export function PartnershipSection({ onCtaClick }) {
  return (
    <section id="partner" className="relative py-24 md:py-32 bg-[#0A192F] text-white overflow-hidden" data-testid="partnership-section">
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Overline dark>Strategic Partnership</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-balance">
              Own a category-defining business <span className="gold-gradient-text italic">in your city.</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg font-light max-w-md">
              A structured, long-term partnership programme — with technology, brand, training and marketing already in place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={onCtaClick} className="btn-gold rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]" data-testid="partner-cta-primary">
                Apply for Partnership
              </button>
              <a href="#investment" className="rounded-full border border-white/25 text-white/90 hover:bg-white hover:text-[#0A192F] transition-colors px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em]">
                See Investment Tiers
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PARTNERSHIP_BENEFITS.map((b, i) => {
              const Icon = Icons[b.icon] || Icons.Sparkles;
              return (
                <motion.div
                  key={b.title}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="glass-dark rounded-2xl p-6"
                  data-testid={`partner-benefit-${i}`}
                >
                  <div className="w-11 h-11 rounded-xl bg-gold/10 text-gold grid place-items-center border border-gold/30">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="mt-5 font-display text-2xl leading-tight">{b.title}</div>
                  <div className="mt-2 text-sm text-white/70 leading-relaxed">{b.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------- INVESTMENT --------------- */
export function InvestmentSection({ onCtaClick }) {
  return (
    <section id="investment" className="relative py-24 md:py-32 bg-white" data-testid="investment-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Overline>Investment Tiers</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-[#0A192F] leading-tight tracking-tight max-w-xl">
              Investment starts from <span className="italic gold-gradient-text">₹3 Lakhs.</span>
            </h2>
          </div>
          <p className="text-[#4B5563] max-w-md">
            Pick a tier that matches your ambition. Higher tiers unlock exclusive territories and multi-brand access.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INVESTMENT_TIERS.map((t, i) => (
            <motion.div
              key={t.amount}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className={`relative rounded-3xl p-7 ${t.featured ? "card-navy" : "card-premium"}`}
              data-testid={`investment-tier-${i}`}
            >
              {t.featured && (
                <div className="absolute -top-3 left-6 text-[10px] tracking-[0.28em] uppercase bg-gold text-[#0A192F] rounded-full px-3 py-1 font-semibold">
                  Most Popular
                </div>
              )}
              <div className={`text-[11px] tracking-[0.28em] uppercase ${t.featured ? "text-gold" : "text-[#AA8C2C]"}`}>{t.tag}</div>
              <div className={`mt-3 font-display text-5xl ${t.featured ? "text-white" : "text-[#0A192F]"}`}>{t.amount}</div>
              <ul className={`mt-6 space-y-2.5 text-sm ${t.featured ? "text-white/85" : "text-[#0A192F]/80"}`}>
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 mt-0.5 ${t.featured ? "text-gold" : "text-[#AA8C2C]"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={onCtaClick}
                className={`mt-7 w-full rounded-full py-3 text-xs font-semibold uppercase tracking-[0.16em] ${t.featured ? "btn-gold" : "btn-outline-navy"}`}
                data-testid={`investment-cta-${i}`}
              >
                Choose {t.tag}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
