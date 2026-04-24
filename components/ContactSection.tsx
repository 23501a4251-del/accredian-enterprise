"use client";
import { useState, useRef, useEffect } from "react";
import { CheckCircle2, Mail, ArrowRight, Loader2 } from "lucide-react";

const teamSizes = [
  "Select team size",
  "1 – 10 employees",
  "11 – 50 employees",
  "51 – 200 employees",
  "201 – 500 employees",
  "501 – 1,000 employees",
  "1,000+ employees",
];

type FormData = {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  message: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    teamSize: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const validate = (): boolean => {
    const errs: Errors = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!form.email.trim()) errs.email = "Work email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.company.trim()) errs.company = "Company name is required";
    if (!form.teamSize || form.teamSize === "Select team size")
      errs.teamSize = "Please select team size";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    // Mock API call
    await new Promise((res) => setTimeout(res, 1500));
    setStatus("success");
  };

  const update = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-gray-900 placeholder-gray-400 outline-none transition-all bg-white ${
      errors[field]
        ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
        : "border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
    }`;

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500 mb-3">
            Get in Touch
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Let's build your learning future together.
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Fill in the form and one of our enterprise L&D consultants will reach out within
            24 hours.
          </p>
        </div>

        <div
          ref={ref}
          className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start max-w-5xl mx-auto"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          {/* Left: Benefits */}
          <div>
            <h3 className="font-display font-semibold text-gray-900 text-xl mb-6">
              What to expect from your demo
            </h3>
            <div className="space-y-4 mb-10">
              {[
                "Free 30-min platform walkthrough with your use case",
                "Custom program recommendation for your industry",
                "Pricing tailored to your team size and scope",
                "No commitment, no spam — just a conversation",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-indigo-600" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>

            {/* Direct contact */}
            <div className="p-5 rounded-2xl bg-indigo-50 border border-indigo-100">
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-3">
                Or reach us directly
              </p>
              <a
                href="mailto:enterprise@accredian.com"
                className="flex items-center gap-2.5 text-indigo-700 hover:text-indigo-900 font-medium text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                enterprise@accredian.com
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["A", "B", "C"].map((l, i) => (
                  <div
                    key={l}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold"
                    style={{ background: `hsl(${220 + i * 25}, 65%, 55%)` }}
                  >
                    {l}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500">
                <span className="font-semibold text-gray-700">500+ enterprises</span> already
                partnered with us
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-lg shadow-gray-100/80 p-7">
            {status === "success" ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7 text-emerald-500" />
                </div>
                <h3 className="font-display font-semibold text-gray-900 text-xl mb-2">
                  Request received!
                </h3>
                <p className="text-gray-400 text-sm max-w-xs mx-auto">
                  Our enterprise team will reach out within 24 hours to schedule your personalized
                  demo.
                </p>
                <button
                  className="mt-6 text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors"
                  onClick={() => { setStatus("idle"); setForm({ name: "", email: "", company: "", teamSize: "", message: "" }); }}
                >
                  Submit another request →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Priya Sharma"
                    value={form.name}
                    onChange={update("name")}
                    className={inputClass("name")}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Work Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="priya@company.com"
                    value={form.email}
                    onChange={update("email")}
                    className={inputClass("email")}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                {/* Company */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Company Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={form.company}
                    onChange={update("company")}
                    className={inputClass("company")}
                  />
                  {errors.company && (
                    <p className="text-xs text-red-500 mt-1">{errors.company}</p>
                  )}
                </div>

                {/* Team Size */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Team Size <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={form.teamSize}
                    onChange={update("teamSize")}
                    className={`${inputClass("teamSize")} cursor-pointer`}
                  >
                    {teamSizes.map((s) => (
                      <option key={s} value={s === "Select team size" ? "" : s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.teamSize && (
                    <p className="text-xs text-red-500 mt-1">{errors.teamSize}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Message{" "}
                    <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your learning objectives..."
                    value={form.message}
                    onChange={update("message")}
                    className={`${inputClass("message")} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 text-white font-semibold text-sm rounded-xl hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-indigo-200 transition-all"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Request a Free Demo
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-gray-400">
                  By submitting, you agree to our{" "}
                  <a href="#" className="text-indigo-500 hover:underline">
                    Privacy Policy
                  </a>
                  . No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
