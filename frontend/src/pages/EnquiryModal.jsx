import { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { X, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INVESTMENT_OPTIONS, PLANNING_OPTIONS, INTEREST_OPTIONS } from "./data";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const EnquiryContext = createContext(null);
export const useEnquiry = () => useContext(EnquiryContext);

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  city: "",
  address: "",
  profession: "",
  company: "",
  investment: "₹3 Lakhs",
  planning: "Immediately",
  interest: "Strategic Partner",
  message: "",
  agreement: true,
};

export function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [sourceLabel, setSourceLabel] = useState("landing");

  const openEnquiry = useCallback((label = "landing") => {
    setSourceLabel(label);
    setOpen(true);
  }, []);
  const closeEnquiry = useCallback(() => setOpen(false), []);

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}
      <EnquiryModal open={open} onClose={closeEnquiry} source={sourceLabel} />
    </EnquiryContext.Provider>
  );
}

function EnquiryModal({ open, onClose, source }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm((s) => ({ ...s, [k]: e?.target ? e.target.value : e }));

  const reset = () => {
    setForm(emptyForm);
    setDone(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.city || !form.address || !form.profession || !form.investment || !form.planning || !form.interest) {
      toast.error("Please complete all required fields.");
      return;
    }
    if (!form.agreement) {
      toast.error("Please agree to be contacted by TRUVYNEX PRIVATE LIMITED.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${API}/leads`, { ...form, source });
      if (res.data?.status === "success") {
        toast.success("Enquiry received. Redirecting to WhatsApp…");
        setDone(true);
        if (res.data.whatsapp_url) {
          setTimeout(() => {
            window.open(res.data.whatsapp_url, "_blank", "noopener,noreferrer");
          }, 1200);
        }
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Unable to submit right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center p-3 sm:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => { onClose(); if (done) reset(); }}
          data-testid="enquiry-modal"
        >
          <div className="absolute inset-0 bg-[#0A192F]/70 backdrop-blur-xl" />
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-[0_40px_120px_-20px_rgba(10,25,47,0.55)] border border-[#0A192F]/10"
          >
            {/* Header */}
            <div className="relative bg-[#0A192F] text-white p-6 sm:p-8 rounded-t-3xl overflow-hidden">
              <div className="absolute inset-0 grid-lines opacity-40" />
              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <div className="text-[10px] tracking-[0.28em] uppercase text-gold">Strategic Partner Enquiry</div>
                  <div className="mt-2 font-display text-3xl sm:text-4xl leading-tight">
                    Become a <span className="italic gold-gradient-text">Strategic Partner</span>
                  </div>
                  <div className="mt-2 text-white/70 text-sm max-w-md">
                    Fill your details to receive complete business information from our partnership team.
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#0A192F] grid place-items-center transition-colors"
                  aria-label="Close"
                  data-testid="enquiry-close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            {done ? (
              <div className="p-8 sm:p-10 text-center" data-testid="enquiry-success">
                <div className="mx-auto w-16 h-16 rounded-full bg-[#F2E8C6] text-[#AA8C2C] grid place-items-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="mt-6 font-display text-3xl text-[#0A192F]">Enquiry received.</h3>
                <p className="mt-3 text-[#4B5563] max-w-md mx-auto">
                  Our business consultant will call you within 24 hours. Meanwhile, we are opening WhatsApp so you can continue the conversation instantly.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button onClick={reset} className="btn-outline-navy rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]" data-testid="enquiry-submit-another">
                    Submit Another Enquiry
                  </button>
                  <button onClick={onClose} className="btn-navy rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]">
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="p-6 sm:p-8 space-y-4" data-testid="enquiry-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Full Name *" id="ef-name">
                    <Input id="ef-name" required value={form.name} onChange={set("name")} placeholder="Your name" className="mt-2" data-testid="enquiry-name" />
                  </Field>
                  <Field label="Mobile Number *" id="ef-phone">
                    <Input id="ef-phone" required value={form.phone} onChange={set("phone")} placeholder="10-digit mobile" className="mt-2" data-testid="enquiry-phone" />
                  </Field>
                  <Field label="Email Address" id="ef-email">
                    <Input id="ef-email" type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" className="mt-2" data-testid="enquiry-email" />
                  </Field>
                  <Field label="City *" id="ef-city">
                    <Input id="ef-city" required value={form.city} onChange={set("city")} placeholder="Your city" className="mt-2" data-testid="enquiry-city" />
                  </Field>
                </div>

                <Field label="Complete Address *" id="ef-address">
                  <Textarea id="ef-address" required rows={2} value={form.address} onChange={set("address")} placeholder="Full postal address" className="mt-2" data-testid="enquiry-address" />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Current Profession *" id="ef-profession">
                    <Input id="ef-profession" required value={form.profession} onChange={set("profession")} placeholder="Doctor, Educator, Business Owner…" className="mt-2" data-testid="enquiry-profession" />
                  </Field>
                  <Field label="Company Name" id="ef-company">
                    <Input id="ef-company" value={form.company} onChange={set("company")} placeholder="If applicable" className="mt-2" data-testid="enquiry-company" />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Investment Capacity *">
                    <Select value={form.investment} onValueChange={set("investment")}>
                      <SelectTrigger className="mt-2" data-testid="enquiry-investment"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {INVESTMENT_OPTIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Planning To Start *">
                    <Select value={form.planning} onValueChange={set("planning")}>
                      <SelectTrigger className="mt-2" data-testid="enquiry-planning"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {PLANNING_OPTIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Interested In *">
                    <Select value={form.interest} onValueChange={set("interest")}>
                      <SelectTrigger className="mt-2" data-testid="enquiry-interest"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {INTEREST_OPTIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <Field label="Message" id="ef-message">
                  <Textarea id="ef-message" rows={3} value={form.message} onChange={set("message")} placeholder="Anything you'd like us to know" className="mt-2" data-testid="enquiry-message" />
                </Field>

                <label className="flex items-start gap-3 pt-1 select-none cursor-pointer" data-testid="enquiry-agreement-label">
                  <Checkbox checked={form.agreement} onCheckedChange={(v) => setForm((s) => ({ ...s, agreement: !!v }))} className="mt-0.5 data-[state=checked]:bg-[#0A192F] data-[state=checked]:border-[#0A192F]" data-testid="enquiry-agreement" />
                  <span className="text-sm text-[#4B5563] leading-relaxed">
                    I agree to be contacted by TRUVYNEX PRIVATE LIMITED via phone, WhatsApp or email regarding partnership opportunities.
                  </span>
                </label>

                <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold rounded-full py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2 flex-1 disabled:opacity-70"
                    data-testid="enquiry-submit"
                  >
                    {loading ? "Sending…" : (<>Submit Enquiry <ArrowRight className="w-4 h-4" /></>)}
                  </button>
                  <div className="text-[11px] text-[#4B5563] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#AA8C2C]" />
                    Your details are safe with Truvynex.
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, id, children }) {
  return (
    <div>
      <Label htmlFor={id} className="text-[11px] tracking-[0.22em] uppercase text-[#4B5563] font-semibold">{label}</Label>
      {children}
    </div>
  );
}
