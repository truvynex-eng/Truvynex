import { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { X, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INVESTMENT_OPTIONS, PLANNING_OPTIONS, INTEREST_OPTIONS, OCCUPATION_OPTIONS, COMPANY } from "./data";
import { trackLead } from "./Analytics";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const EnquiryContext = createContext(null);
export const useEnquiry = () => useContext(EnquiryContext);

const emptyEligibility = { investment: "₹3 Lakhs", occupation: "Business Owner", planning: "Immediately" };
const emptyForm = {
  name: "", phone: "", email: "", city: "",
  address: "", company: "",
  interest: "Strategic Partner",
  message: "",
  agreement: true,
};

export function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("eligibility"); // eligibility | form | success
  const [eligibility, setEligibility] = useState(emptyEligibility);
  const [source, setSource] = useState("landing");

  const openEnquiry = useCallback((label = "landing") => {
    setSource(label);
    setStep("eligibility");
    setEligibility(emptyEligibility);
    setOpen(true);
  }, []);
  const closeEnquiry = useCallback(() => setOpen(false), []);

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}
      <EnquiryFlow
        open={open}
        onClose={closeEnquiry}
        step={step}
        setStep={setStep}
        eligibility={eligibility}
        setEligibility={setEligibility}
        source={source}
      />
    </EnquiryContext.Provider>
  );
}

function EnquiryFlow({ open, onClose, step, setStep, eligibility, setEligibility, source }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center p-3 sm:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="enquiry-modal"
        >
          <div className="absolute inset-0 bg-[#0A192F]/70 backdrop-blur-2xl" />
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-[0_40px_120px_-20px_rgba(10,25,47,0.55)] border border-[#0A192F]/10"
          >
            {step === "eligibility" && (
              <EligibilityStep
                eligibility={eligibility}
                setEligibility={setEligibility}
                onClose={onClose}
                onNext={() => setStep("form")}
              />
            )}
            {step === "form" && (
              <MainForm
                eligibility={eligibility}
                source={source}
                onBack={() => setStep("eligibility")}
                onClose={onClose}
                onSuccess={() => setStep("success")}
              />
            )}
            {step === "success" && (
              <SuccessStep onClose={onClose} onRestart={() => setStep("eligibility")} />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Step 1: Eligibility ---------- */
function EligibilityStep({ eligibility, setEligibility, onClose, onNext }) {
  const set = (k) => (v) => setEligibility((s) => ({ ...s, [k]: v }));
  const check = () => {
    // All investment options are ₹3 Lakh or above — always eligible.
    onNext();
  };

  return (
    <>
      <ModalHeader
        eyebrow="Smart Eligibility Checker"
        title={<>Are you ready to become a <span className="italic gold-gradient-text">Strategic Working Partner?</span></>}
        sub="Answer three quick questions and we'll unlock the complete business proposal."
        onClose={onClose}
      />

      <div className="p-6 sm:p-8 space-y-6" data-testid="eligibility-step">
        <StepIndicator active={0} />

        <FieldBlock number="01" label="Investment Capacity">
          <Select value={eligibility.investment} onValueChange={set("investment")}>
            <SelectTrigger className="mt-3 h-12" data-testid="eligibility-investment"><SelectValue /></SelectTrigger>
            <SelectContent>
              {INVESTMENT_OPTIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
        </FieldBlock>

        <FieldBlock number="02" label="Current Occupation">
          <Select value={eligibility.occupation} onValueChange={set("occupation")}>
            <SelectTrigger className="mt-3 h-12" data-testid="eligibility-occupation"><SelectValue /></SelectTrigger>
            <SelectContent>
              {OCCUPATION_OPTIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
        </FieldBlock>

        <FieldBlock number="03" label="Planning To Start">
          <Select value={eligibility.planning} onValueChange={set("planning")}>
            <SelectTrigger className="mt-3 h-12" data-testid="eligibility-planning"><SelectValue /></SelectTrigger>
            <SelectContent>
              {PLANNING_OPTIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
        </FieldBlock>

        <button
          onClick={check}
          className="btn-gold w-full rounded-full py-4 text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2"
          data-testid="eligibility-check"
        >
          <Sparkles className="w-4 h-4" /> Check Eligibility
        </button>
        <div className="flex items-center gap-2 text-[11px] text-[#4B5563]">
          <ShieldCheck className="w-4 h-4 text-[#AA8C2C]" /> Your information is completely secure. We never share your details.
        </div>
      </div>
    </>
  );
}

/* ---------- Step 2: Main Form ---------- */
function MainForm({ eligibility, source, onBack, onClose, onSuccess }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm((s) => ({ ...s, [k]: e?.target ? e.target.value : e }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.city || !form.address) {
      toast.error("Please complete all required fields.");
      return;
    }
    if (!form.agreement) {
      toast.error("Please agree to be contacted by TRUVYNEX PRIVATE LIMITED.");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        ...form,
        investment: eligibility.investment,
        planning: eligibility.planning,
        occupation: eligibility.occupation,
        profession: eligibility.occupation, // backend uses profession for compat
        source,
      };
      // Prune empty optional fields to avoid backend validation errors
      Object.keys(payload).forEach((k) => {
        if (payload[k] === "" || payload[k] === null || payload[k] === undefined) delete payload[k];
      });
      // Ensure required fields (in case pruning removed them via typo)
      payload.name = form.name; payload.phone = form.phone; payload.city = form.city; payload.address = form.address;
      payload.investment = eligibility.investment;
      payload.agreement = !!form.agreement;
      const res = await axios.post(`${API}/leads`, payload);
      if (res.data?.status === "success") {
        trackLead({ investment: eligibility.investment, occupation: eligibility.occupation, interest: form.interest, source });
        toast.success("Enquiry received. Downloading Company Profile & opening WhatsApp…");
        // 1) Auto-download company profile PDF
        try {
          const a = document.createElement("a");
          a.href = COMPANY.profilePdf;
          a.download = "TRUVYNEX-Company-Profile.pdf";
          a.rel = "noopener";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        } catch (_) { /* ignore */ }
        onSuccess();
        // 2) Open WhatsApp
        if (res.data.whatsapp_url) {
          setTimeout(() => window.open(res.data.whatsapp_url, "_blank", "noopener,noreferrer"), 1000);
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
    <>
      <ModalHeader
        eyebrow="Strategic Partner Enquiry"
        title={<>Become a <span className="italic gold-gradient-text">Strategic Working Partner</span></>}
        sub="Fill your details to receive the complete business proposal, Company Profile PDF and a direct WhatsApp connect with our team."
        onClose={onClose}
        onBack={onBack}
      />

      <form onSubmit={submit} className="p-6 sm:p-8 space-y-4" data-testid="enquiry-form">
        <StepIndicator active={1} />

        {/* Eligibility summary chips */}
        <div className="flex flex-wrap gap-2">
          <SummaryChip label="Investment" value={eligibility.investment} />
          <SummaryChip label="Occupation" value={eligibility.occupation} />
          <SummaryChip label="Planning" value={eligibility.planning} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name *" id="ef-name">
            <Input id="ef-name" required value={form.name} onChange={set("name")} placeholder="Your name" className="mt-2 h-11" data-testid="enquiry-name" />
          </Field>
          <Field label="Mobile Number *" id="ef-phone">
            <Input id="ef-phone" required value={form.phone} onChange={set("phone")} placeholder="10-digit mobile" className="mt-2 h-11" data-testid="enquiry-phone" />
          </Field>
          <Field label="Email Address" id="ef-email">
            <Input id="ef-email" type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" className="mt-2 h-11" data-testid="enquiry-email" />
          </Field>
          <Field label="City *" id="ef-city">
            <Input id="ef-city" required value={form.city} onChange={set("city")} placeholder="Your city" className="mt-2 h-11" data-testid="enquiry-city" />
          </Field>
        </div>

        <Field label="Complete Address *" id="ef-address">
          <Textarea id="ef-address" required rows={2} value={form.address} onChange={set("address")} placeholder="Full postal address" className="mt-2" data-testid="enquiry-address" />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Company Name" id="ef-company">
            <Input id="ef-company" value={form.company} onChange={set("company")} placeholder="If applicable" className="mt-2 h-11" data-testid="enquiry-company" />
          </Field>
          <Field label="Interested In *">
            <Select value={form.interest} onValueChange={set("interest")}>
              <SelectTrigger className="mt-2 h-11" data-testid="enquiry-interest"><SelectValue /></SelectTrigger>
              <SelectContent>
                {INTEREST_OPTIONS.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <Field label="Message" id="ef-message">
          <Textarea id="ef-message" rows={3} value={form.message} onChange={set("message")} placeholder="Anything you'd like us to know" className="mt-2" data-testid="enquiry-message" />
        </Field>

        <label className="flex items-start gap-3 pt-1 select-none cursor-pointer">
          <Checkbox checked={form.agreement} onCheckedChange={(v) => setForm((s) => ({ ...s, agreement: !!v }))} className="mt-0.5 data-[state=checked]:bg-[#0A192F] data-[state=checked]:border-[#0A192F]" data-testid="enquiry-agreement" />
          <span className="text-sm text-[#4B5563] leading-relaxed">
            I agree to be contacted by TRUVYNEX PRIVATE LIMITED via phone, WhatsApp or email regarding partnership opportunities.
          </span>
        </label>

        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="btn-gold rounded-full py-4 px-6 text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2 flex-1 disabled:opacity-70"
            data-testid="enquiry-submit"
          >
            {loading ? "Sending…" : (<>Submit Enquiry <ArrowRight className="w-4 h-4" /></>)}
          </button>
          <div className="text-[11px] text-[#4B5563] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#AA8C2C]" />
            Your information is completely secure. We never share your information with anyone.
          </div>
        </div>
      </form>
    </>
  );
}

/* ---------- Step 3: Success ---------- */
function SuccessStep({ onClose, onRestart }) {
  return (
    <div className="p-8 sm:p-12 text-center" data-testid="enquiry-success">
      <ModalHeaderClose onClose={onClose} />
      <div className="mx-auto w-16 h-16 rounded-full bg-[#F2E8C6] text-[#AA8C2C] grid place-items-center">
        <CheckCircle2 className="w-8 h-8" />
      </div>
      <h3 className="mt-6 font-display text-3xl text-[#0A192F]">Enquiry received.</h3>
      <p className="mt-3 text-[#4B5563] max-w-md mx-auto">
        Your Company Profile is downloading and WhatsApp is opening now. Our business consultant will also call you within 24 hours.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button onClick={onRestart} className="btn-outline-navy rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]" data-testid="enquiry-submit-another">
          Submit Another Enquiry
        </button>
        <button onClick={onClose} className="btn-navy rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]">
          Close
        </button>
      </div>
    </div>
  );
}

/* ---------- Building blocks ---------- */
function ModalHeader({ eyebrow, title, sub, onClose, onBack }) {
  return (
    <div className="relative bg-[#0A192F] text-white p-6 sm:p-8 rounded-t-3xl overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <div className="text-[10px] tracking-[0.28em] uppercase text-gold">{eyebrow}</div>
          <div className="mt-2 font-display text-3xl sm:text-4xl leading-tight text-balance">{title}</div>
          {sub && <div className="mt-2 text-white/70 text-sm max-w-md">{sub}</div>}
        </div>
        <div className="flex items-center gap-2">
          {onBack && (
            <button
              onClick={onBack}
              className="hidden sm:inline-flex h-10 px-3 rounded-full bg-white/10 hover:bg-white/15 text-white text-[11px] tracking-[0.14em] uppercase items-center"
              data-testid="enquiry-back"
            >
              Back
            </button>
          )}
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
    </div>
  );
}

function ModalHeaderClose({ onClose }) {
  return (
    <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0A192F]/5 hover:bg-[#0A192F] text-[#0A192F] hover:text-white grid place-items-center" aria-label="Close" data-testid="enquiry-close">
      <X className="w-5 h-5" />
    </button>
  );
}

function StepIndicator({ active }) {
  return (
    <div className="flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase text-[#4B5563]">
      <StepDot n="01" label="Eligibility" active={active === 0} done={active > 0} />
      <div className="flex-1 h-px bg-[#0A192F]/10" />
      <StepDot n="02" label="Details" active={active === 1} done={active > 1} />
      <div className="flex-1 h-px bg-[#0A192F]/10" />
      <StepDot n="03" label="Connect" active={active === 2} done={false} />
    </div>
  );
}

function StepDot({ n, label, active, done }) {
  const cls = active ? "bg-[#0A192F] text-gold border-[#0A192F]" : done ? "bg-gold text-[#0A192F] border-gold" : "bg-white text-[#4B5563] border-[#0A192F]/15";
  return (
    <div className="flex items-center gap-2">
      <span className={`w-7 h-7 rounded-full grid place-items-center border font-semibold text-[10px] ${cls}`}>{n}</span>
      <span className="hidden sm:inline">{label}</span>
    </div>
  );
}

function FieldBlock({ number, label, children }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="w-8 h-8 rounded-full bg-[#F2E8C6] text-[#AA8C2C] font-semibold text-xs grid place-items-center">{number}</span>
        <div className="text-[11px] tracking-[0.22em] uppercase text-[#0A192F] font-semibold">{label}</div>
      </div>
      {children}
    </div>
  );
}

function SummaryChip({ label, value }) {
  return (
    <div className="rounded-full bg-[#F8F9FA] border border-[#0A192F]/10 px-3 py-1.5 text-[11px] flex items-center gap-1.5">
      <span className="text-[#4B5563] uppercase tracking-[0.2em] text-[10px]">{label}</span>
      <span className="text-[#0A192F] font-semibold">{value}</span>
    </div>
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
