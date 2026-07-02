import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Star, Quote } from "lucide-react";
import { GALLERY, MEDIA_VIDEOS, TESTIMONIALS } from "./data";

function Overline({ children, dark = false }) {
  return (
    <div className={`inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold ${dark ? "text-gold" : "text-[#AA8C2C]"}`}>
      <span className={`w-8 h-px ${dark ? "bg-gold" : "bg-[#AA8C2C]"}`} />
      {children}
    </div>
  );
}

/* --------------- PROJECTS / GALLERY --------------- */
export function GallerySection() {
  const [active, setActive] = useState(null);
  return (
    <section id="projects" className="relative py-24 md:py-32 bg-[#F8F9FA]" data-testid="gallery-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Overline>Projects & Gallery</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-[#0A192F] leading-tight tracking-tight max-w-xl">
              A glimpse of what we <span className="italic gold-gradient-text">build together.</span>
            </h2>
          </div>
          <p className="text-[#4B5563] max-w-md">
            Clinics, AI labs, training rooms, partner meetings and launch events — moments from the Truvynex ecosystem.
          </p>
        </div>

        <div id="gallery" className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {GALLERY.map((g, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(g)}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className={`relative rounded-2xl overflow-hidden group card-premium ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "row-span-2" : ""} ${i === 5 ? "col-span-2" : ""}`}
              data-testid={`gallery-item-${i}`}
            >
              <img src={g.url} alt={g.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.08]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/80 via-transparent to-transparent opacity-90 group-hover:opacity-100" />
              <div className="absolute bottom-3 left-4 right-4 text-left">
                <div className="text-[10px] tracking-[0.28em] uppercase text-gold">{g.cat}</div>
                <div className="text-white text-sm font-medium line-clamp-1">{g.alt}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] bg-[#0A192F]/85 backdrop-blur-md grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            data-testid="gallery-modal"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-3xl overflow-hidden glass-dark p-2"
            >
              <img src={active.url} alt={active.alt} className="w-full max-h-[80vh] object-contain rounded-2xl" />
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-[10px] tracking-[0.28em] uppercase text-gold">{active.cat}</div>
                <div className="text-sm">{active.alt}</div>
              </div>
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#0A192F] grid place-items-center"
                aria-label="Close"
                data-testid="gallery-modal-close"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* --------------- MEDIA --------------- */
export function MediaSection({ activeVideo, setActiveVideo }) {
  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e) => { if (e.key === "Escape") setActiveVideo(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo, setActiveVideo]);
  return (
    <section id="media" className="relative py-24 md:py-32 bg-white" data-testid="media-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Overline>Media Center</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-[#0A192F] leading-tight tracking-tight max-w-xl">
              Videos, walkthroughs & <span className="italic gold-gradient-text">broadcasts.</span>
            </h2>
          </div>
          <p className="text-[#4B5563] max-w-md">
            Corporate presentations, product walkthroughs and partner training — curated for prospective partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MEDIA_VIDEOS.map((v, i) => (
            <motion.button
              key={i}
              onClick={() => setActiveVideo(v)}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="text-left card-premium rounded-2xl overflow-hidden group"
              data-testid={`media-video-${i}`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img src={v.thumb} alt={v.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" onError={(e) => { e.target.src = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/80 to-transparent" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="w-14 h-14 rounded-full bg-white/95 text-[#0A192F] grid place-items-center group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-[#0A192F] ml-0.5" />
                  </span>
                </div>
                <div className="absolute top-3 left-3 text-[10px] tracking-[0.24em] uppercase text-gold bg-[#0A192F]/70 px-2 py-1 rounded-full">
                  {v.type}
                </div>
              </div>
              <div className="p-5">
                <div className="font-display text-xl text-[#0A192F] leading-tight">{v.title}</div>
                {v.desc && <p className="mt-2 text-sm text-[#4B5563] leading-relaxed line-clamp-3">{v.desc}</p>}
                <div className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0A192F] group-hover:text-[#AA8C2C]">
                  <Play className="w-3 h-3 fill-current" /> Watch Video
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="fixed inset-0 z-[70] bg-[#0A192F]/85 backdrop-blur-md grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            data-testid="media-modal"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden glass-dark"
            >
              <iframe
                title={activeVideo.title}
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="w-full h-full"
              />
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white text-[#0A192F] grid place-items-center"
                aria-label="Close"
                data-testid="media-modal-close"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* --------------- TESTIMONIALS --------------- */
export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-[#0A192F] text-white overflow-hidden" data-testid="testimonials-section">
      <div className="absolute inset-0 grid-lines opacity-30" />
      <div className="absolute -bottom-24 -left-24 w-[520px] h-[520px] rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Overline dark>Testimonials</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight tracking-tight max-w-xl">
              Partners who chose <span className="italic gold-gradient-text">Truvynex.</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-gold text-gold" />)}</div>
            <div className="text-sm text-white/80">
              <span className="font-semibold text-white">4.9 / 5</span> · Google Rating
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-dark rounded-3xl p-8"
              data-testid={`testimonial-card-${i}`}
            >
              <Quote className="w-8 h-8 text-gold" />
              <p className="mt-5 font-display text-2xl leading-snug text-white">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 text-gold grid place-items-center font-display text-lg">
                  {t.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <div className="text-sm text-white font-medium">{t.name}</div>
                  <div className="text-xs text-white/60">{t.role}</div>
                </div>
              </div>
              <div className="mt-4 flex">{[...Array(t.stars)].map((_, k) => <Star key={k} className="w-4 h-4 fill-gold text-gold" />)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
