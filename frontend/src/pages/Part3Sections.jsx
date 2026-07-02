import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { PROJECTS, FOUNDER, COMPANY } from "./data";

function Overline({ children, dark = false }) {
  return (
    <div className={`inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold ${dark ? "text-gold" : "text-[#AA8C2C]"}`}>
      <span className={`w-8 h-px ${dark ? "bg-gold" : "bg-[#AA8C2C]"}`} />
      {children}
    </div>
  );
}

/* --------------- REAL PROJECTS --------------- */
export function ProjectsSection({ onCtaClick }) {
  return (
    <section id="projects" className="relative py-24 md:py-32 bg-white" data-testid="projects-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Overline>Real Projects</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-[#0A192F] leading-[1.02] tracking-tight text-balance max-w-2xl">
              What Truvynex is <span className="italic gold-gradient-text">building</span> — right now.
            </h2>
          </div>
          <p className="text-[#4B5563] max-w-md">
            Six live workstreams across healthcare, artificial intelligence and education — engineered for scale via our Strategic Working Partner network.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group card-premium rounded-3xl overflow-hidden flex flex-col"
              data-testid={`project-card-${i}`}
            >
              <div className="relative h-56 overflow-hidden">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.08]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 rounded-full glass-dark px-3 py-1 text-[10px] tracking-[0.24em] uppercase text-gold">
                  Project · 0{i + 1}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-[10px] tracking-[0.28em] uppercase text-white/80">{p.tag}</div>
                  <div className="text-white font-display text-2xl leading-tight">{p.title}</div>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[#4B5563] leading-relaxed">{p.desc}</p>
                <button
                  onClick={onCtaClick}
                  className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#0A192F] hover:text-[#AA8C2C]"
                  data-testid={`project-learn-${i}`}
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------- FOUNDER MESSAGE --------------- */
export function FounderSection({ onCtaClick }) {
  return (
    <section id="founder" className="relative py-24 md:py-32 bg-[#F8F9FA] overflow-hidden" data-testid="founder-section">
      <div className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden card-premium">
              <img src={FOUNDER.photo} alt={FOUNDER.name} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold">Founder & MD</div>
                <div className="mt-1 font-display text-3xl leading-tight">{FOUNDER.name}</div>
                <div className="text-white/75 text-sm mt-1">TRUVYNEX PRIVATE LIMITED</div>
              </div>
              {/* Decorative gold ring */}
              <div className="absolute -inset-1 rounded-[36px] border border-[#D4AF37]/25 pointer-events-none" />
            </div>
          </motion.div>

          {/* Message */}
          <div className="lg:col-span-7">
            <Overline>A Message From Our Founder</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-[#0A192F] leading-[1.02] tracking-tight text-balance">
              <span className="italic gold-gradient-text">&ldquo;</span>Building the future is a <span className="italic">long game</span> — and we prefer it that way.<span className="italic gold-gradient-text">&rdquo;</span>
            </h2>

            <div className="relative mt-8 pl-6 border-l-2 border-[#D4AF37]/40">
              <Quote className="absolute -left-3 top-0 w-6 h-6 text-[#D4AF37] bg-[#F8F9FA] p-1 rounded-full" />
              <div className="space-y-4">
                {FOUNDER.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                    className="text-[#0A192F]/85 text-[17px] leading-relaxed"
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Sign-off + signature */}
            <div className="mt-10 flex flex-wrap items-end gap-8">
              <div>
                <div className="text-[#4B5563] text-sm">Warm regards,</div>
                <SignatureMark />
                <div className="mt-2 font-display text-xl text-[#0A192F]">Founder & Managing Director</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#AA8C2C]">TRUVYNEX PRIVATE LIMITED · Since 2022</div>
              </div>

              <button onClick={onCtaClick} className="btn-gold rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2" data-testid="founder-cta">
                Partner With Us <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Trust footnote */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-[11px]">
              <div><div className="uppercase tracking-[0.24em] text-[#4B5563]">CIN</div><div className="text-[#0A192F] font-medium">{COMPANY.legal.cin}</div></div>
              <div><div className="uppercase tracking-[0.24em] text-[#4B5563]">DPIIT</div><div className="text-[#0A192F] font-medium">{COMPANY.legal.dpiit}</div></div>
              <div><div className="uppercase tracking-[0.24em] text-[#4B5563]">GSTIN</div><div className="text-[#0A192F] font-medium">{COMPANY.legal.gst}</div></div>
              <div><div className="uppercase tracking-[0.24em] text-[#4B5563]">Founded</div><div className="text-[#0A192F] font-medium">2022</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SignatureMark() {
  // Hand-written style SVG signature (Truvynex)
  return (
    <svg viewBox="0 0 260 70" width="200" height="54" className="mt-3" aria-hidden="true">
      <defs>
        <linearGradient id="sigGrad" x1="0" x2="1">
          <stop offset="0" stopColor="#AA8C2C" />
          <stop offset="0.6" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#AA8C2C" />
        </linearGradient>
      </defs>
      <path
        d="M6 46 C 20 20, 34 20, 42 36 S 66 60, 78 30 C 86 12, 100 40, 108 32 S 128 8, 140 34 C 150 56, 168 22, 178 34 S 200 62, 214 30 C 224 8, 244 40, 254 26"
        fill="none" stroke="url(#sigGrad)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
      />
      <text x="240" y="66" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontSize="14" fill="#0A192F" textAnchor="end">— Truvynex</text>
    </svg>
  );
}
