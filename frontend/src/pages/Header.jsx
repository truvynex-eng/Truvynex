import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, COMPANY } from "./data";

export default function Header({ onCtaClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}
      data-testid="site-header"
    >
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 transition-all duration-500`}>
        <div className={`glass-light rounded-full flex items-center justify-between pl-5 pr-2 py-2 ${scrolled ? "shadow-[0_10px_40px_-15px_rgba(10,25,47,0.25)]" : ""}`}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group" data-testid="nav-logo">
            <div className="w-9 h-9 rounded-full bg-[#0A192F] flex items-center justify-center border border-gold/30">
              <span className="font-display text-gold text-lg leading-none">T</span>
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-[#0A192F] text-lg font-semibold tracking-tight">Truvynex</span>
              <span className="text-[9px] tracking-[0.28em] text-[#4B5563] uppercase">Pvt · Ltd</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-1 text-sm">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-2.5 py-2 rounded-full text-[13px] text-[#0A192F]/80 hover:text-[#0A192F] hover:bg-white/60 transition-colors whitespace-nowrap"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${COMPANY.phoneE164}`}
              className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs text-[#0A192F]/80 hover:text-[#0A192F]"
              data-testid="header-phone"
            >
              <Phone className="w-3.5 h-3.5" /> {COMPANY.phone}
            </a>
            <button
              onClick={onCtaClick}
              className="btn-gold hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap"
              data-testid="header-cta-button"
            >
              Become Partner
            </button>
            <button
              className="xl:hidden w-10 h-10 rounded-full grid place-items-center text-[#0A192F] hover:bg-white"
              onClick={() => setOpen((s) => !s)}
              aria-label="Menu"
              data-testid="mobile-menu-toggle"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="xl:hidden mx-auto max-w-7xl px-4 sm:px-6 mt-2"
            data-testid="mobile-menu"
          >
            <div className="glass-light rounded-2xl p-4 grid grid-cols-2 gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 text-sm text-[#0A192F]/85 hover:bg-white rounded-xl"
                  data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => { setOpen(false); onCtaClick && onCtaClick(); }}
                className="col-span-2 btn-gold rounded-xl py-3 mt-2 text-xs font-semibold uppercase tracking-[0.16em]"
                data-testid="mobile-cta-button"
              >
                Become Strategic Partner
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
