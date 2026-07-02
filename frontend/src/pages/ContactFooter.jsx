import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Phone, Mail, MapPin, ArrowRight, HelpCircle } from "lucide-react";
import { COMPANY, FAQS } from "./data";
import { useEnquiry } from "./EnquiryModal";

function Overline({ children }) {
  return (
    <div className="inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold text-[#AA8C2C]">
      <span className="w-8 h-px bg-[#AA8C2C]" /> {children}
    </div>
  );
}

export function FaqSection() {
  const { openEnquiry } = useEnquiry() || {};
  return (
    <section id="faq" className="relative py-24 md:py-32 bg-[#F8F9FA]" data-testid="faq-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Overline>Frequently Asked</Overline>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-[#0A192F] leading-[1.02] tracking-tight text-balance">
              Everything you need to know <span className="italic gold-gradient-text">before you partner.</span>
            </h2>
            <p className="mt-5 text-[#4B5563] max-w-md">
              Still have questions? Our business consultants respond within 24 hours.
            </p>
            <button onClick={() => openEnquiry?.("faq")} className="mt-6 btn-navy rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2" data-testid="faq-cta">
              Talk To Expert <ArrowRight className="w-4 h-4" />
            </button>

            <div className="mt-10 card-premium rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#F2E8C6] text-[#0A192F] grid place-items-center shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] tracking-[0.24em] uppercase text-[#AA8C2C]">Prefer to write?</div>
                <div className="mt-1 text-[#0A192F]">Email us at <a className="gold-underline font-medium" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
                <div className="text-[#4B5563] text-sm mt-1">Or call <a className="text-[#0A192F] font-medium" href={`tel:${COMPANY.phoneE164}`}>{COMPANY.phone}</a> · Mon–Sat, 10 AM–7 PM IST</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="border-y border-[#0A192F]/10 divide-y divide-[#0A192F]/10">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-none" data-testid={`faq-item-${i}`}>
                  <AccordionTrigger className="text-left font-display text-lg md:text-xl text-[#0A192F] hover:no-underline py-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#4B5563] leading-relaxed pb-6 text-base">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { openEnquiry } = useEnquiry() || {};
  const mapQuery = encodeURIComponent(`${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.city}, ${COMPANY.address.state} ${COMPANY.address.pin}`);
  const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-white" data-testid="contact-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mb-14">
          <Overline>Contact</Overline>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-[#0A192F] leading-[1.02] tracking-tight text-balance">
            Let&apos;s build a <span className="italic gold-gradient-text">Truvynex</span> in your city.
          </h2>
          <p className="mt-5 text-[#4B5563] text-lg font-light max-w-2xl">
            Call, email or apply for the Strategic Partner programme — our team will get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact cards */}
          <div className="lg:col-span-5 space-y-4">
            <motion.a
              href={`tel:${COMPANY.phoneE164}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-premium rounded-2xl p-6 flex items-center justify-between gap-4 group"
              data-testid="contact-call"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F2E8C6] text-[#0A192F] grid place-items-center"><Phone className="w-5 h-5" /></div>
                <div>
                  <div className="text-[10px] tracking-[0.24em] uppercase text-[#AA8C2C]">Customer Support</div>
                  <div className="text-lg text-[#0A192F] font-medium">{COMPANY.phone}</div>
                </div>
              </div>
              <span className="btn-outline-navy rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em]">Call Now</span>
            </motion.a>

            <motion.a
              href={`mailto:${COMPANY.email}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="card-premium rounded-2xl p-6 flex items-center justify-between gap-4 group"
              data-testid="contact-email-btn"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F2E8C6] text-[#0A192F] grid place-items-center"><Mail className="w-5 h-5" /></div>
                <div>
                  <div className="text-[10px] tracking-[0.24em] uppercase text-[#AA8C2C]">Email</div>
                  <div className="text-lg text-[#0A192F] font-medium">{COMPANY.email}</div>
                </div>
              </div>
              <span className="btn-outline-navy rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em]">Send Email</span>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-premium rounded-2xl p-6 flex items-start gap-4"
              data-testid="contact-office"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F2E8C6] text-[#0A192F] grid place-items-center shrink-0"><MapPin className="w-5 h-5" /></div>
              <div>
                <div className="text-[10px] tracking-[0.24em] uppercase text-[#AA8C2C]">Registered Office</div>
                <address className="not-italic text-[#0A192F] text-[15px] leading-relaxed mt-1">
                  {COMPANY.address.line1}<br />
                  {COMPANY.address.line2}<br />
                  {COMPANY.address.city}, {COMPANY.address.state} {COMPANY.address.pin}<br />
                  India
                </address>
                <a href={mapLink} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs tracking-[0.16em] uppercase text-[#AA8C2C] hover:text-[#0A192F] font-semibold">Get Directions →</a>
              </div>
            </motion.div>

            <button
              onClick={() => openEnquiry?.("contact")}
              className="w-full btn-gold rounded-full py-4 text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2"
              data-testid="contact-cta"
            >
              Become Strategic Partner <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Google Map */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden card-premium h-full min-h-[420px]">
              <iframe
                title="TRUVYNEX Registered Office"
                src={mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 420 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="contact-map"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { openEnquiry } = useEnquiry() || {};
  return (
    <footer className="relative bg-[#0A192F] text-white pt-20 pb-10 border-t border-white/10" data-testid="footer">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white/5 border border-gold/30 grid place-items-center font-display text-gold text-xl">T</div>
              <div>
                <div className="font-display text-2xl">Truvynex Private Limited</div>
                <div className="text-[10px] tracking-[0.28em] uppercase text-gold">Innovation Since 2022</div>
              </div>
            </div>
            <p className="mt-6 text-white/70 text-sm max-w-md leading-relaxed">
              Building the future of Healthcare, Artificial Intelligence and Education through a nationwide network of strategic partners.
            </p>
            <button onClick={() => openEnquiry?.("footer")} className="mt-6 btn-gold rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]" data-testid="footer-cta">
              Become Partner
            </button>
          </div>

          <div className="md:col-span-2">
            <div className="text-[10px] tracking-[0.28em] uppercase text-gold mb-4">Verticals</div>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>Healthcare</li>
              <li>Artificial Intelligence</li>
              <li>Education</li>
            </ul>
            <div className="text-[10px] tracking-[0.28em] uppercase text-gold mt-6 mb-4">Brands</div>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>HELP24</li>
              <li>HealMe Micro Clinic</li>
              <li>NexAILab</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] tracking-[0.28em] uppercase text-gold mb-4">Customer Support</div>
            <div className="text-sm text-white/85">
              <a href={`tel:${COMPANY.phoneE164}`} className="block hover:text-gold">{COMPANY.phone}</a>
              <a href={`mailto:${COMPANY.email}`} className="block mt-1 hover:text-gold">{COMPANY.email}</a>
            </div>
            <div className="text-[10px] tracking-[0.28em] uppercase text-gold mt-6 mb-4">Registered Office</div>
            <address className="not-italic text-sm text-white/80 leading-relaxed">
              {COMPANY.address.line1}<br />
              {COMPANY.address.line2}<br />
              {COMPANY.address.city}, {COMPANY.address.state} {COMPANY.address.pin}
            </address>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] tracking-[0.28em] uppercase text-gold mb-4">Company Information</div>
            <ul className="text-[13px] text-white/80 space-y-2">
              <li><span className="text-white/40 uppercase text-[10px] tracking-[0.24em] block">CIN</span>{COMPANY.legal.cin}</li>
              <li><span className="text-white/40 uppercase text-[10px] tracking-[0.24em] block">GSTIN</span>{COMPANY.legal.gst}</li>
              <li><span className="text-white/40 uppercase text-[10px] tracking-[0.24em] block">PAN</span>{COMPANY.legal.pan}</li>
              <li><span className="text-white/40 uppercase text-[10px] tracking-[0.24em] block">TAN</span>{COMPANY.legal.tan}</li>
              <li><span className="text-white/40 uppercase text-[10px] tracking-[0.24em] block">Startup India (DPIIT)</span>{COMPANY.legal.dpiit}</li>
            </ul>
          </div>
        </div>

        <div className="divider-gold mt-14" />

        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/55">
          <div>© {new Date().getFullYear()} TRUVYNEX PRIVATE LIMITED. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
