"use client";
import { useRef, useState, useEffect } from "react";
import { Search, Palette, Rocket, LineChart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Needs Assessment",
    summary: "We start with a deep-dive audit of your team's skill gaps and strategic objectives.",
    detail:
      "Our L&D consultants conduct structured interviews, skills benchmarking, and role-based gap analysis to map a precise learning agenda for your organization.",
    color: "indigo",
  },
  {
    number: "02",
    icon: Palette,
    title: "Program Design",
    summary: "Custom learning paths are architected with your domain, culture, and timelines in mind.",
    detail:
      "From curriculum selection to cohort composition and mentor matching — every program is built to your specifications, not off-the-shelf.",
    color: "violet",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deployment & Onboarding",
    summary: "Seamless rollout with zero disruption to your team's workflow.",
    detail:
      "White-glove onboarding, SSO integration, HRMS sync, and dedicated account management ensure a day-one-ready launch.",
    color: "blue",
  },
  {
    number: "04",
    icon: LineChart,
    title: "Track & Optimize",
    summary: "Live dashboards surface progress, risks, and ROI in real time.",
    detail:
      "Monthly business reviews, completion nudges, and adaptive content recommendations keep engagement high and learning sticky long after program end.",
    color: "emerald",
  },
];

const colorVariants: Record<string, { bg: string; text: string; border: string; light: string; number: string }> = {
  indigo: {
    bg: "bg-indigo-600",
    text: "text-indigo-600",
    border: "border-indigo-200",
    light: "bg-indigo-50",
    number: "text-indigo-100",
  },
  violet: {
    bg: "bg-violet-600",
    text: "text-violet-600",
    border: "border-violet-200",
    light: "bg-violet-50",
    number: "text-violet-100",
  },
  blue: {
    bg: "bg-blue-600",
    text: "text-blue-600",
    border: "border-blue-200",
    light: "bg-blue-50",
    number: "text-blue-100",
  },
  emerald: {
    bg: "bg-emerald-600",
    text: "text-emerald-600",
    border: "border-emerald-200",
    light: "bg-emerald-50",
    number: "text-emerald-100",
  },
};

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Auto-cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-slate-950 to-indigo-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-indigo-400 mb-3">
            The Process
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
            Live in 14 days. Measurable ROI in 90.
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Our structured methodology takes you from assessment to measurable outcomes
            without disrupting your business operations.
          </p>
        </div>

        {/* Two-column layout: steps list + detail panel */}
        <div ref={ref} className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Step list */}
          <div className="space-y-3">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const colors = colorVariants[step.color];
              const isActive = activeStep === i;

              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(i)}
                  className={`group cursor-pointer rounded-2xl border transition-all duration-300 p-5 ${
                    isActive
                      ? `${colors.border} bg-white/5 shadow-lg shadow-black/20`
                      : "border-white/5 hover:border-white/10 hover:bg-white/3"
                  }`}
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateX(0)" : "translateX(-30px)",
                    transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms, border-color 0.2s, background 0.2s`,
                  }}
                >
                  <div className="flex items-start gap-4">
                    {/* Step number + icon */}
                    <div className="flex-shrink-0 flex flex-col items-center gap-1">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                          isActive ? colors.bg : "bg-white/5"
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400"}`} />
                      </div>
                      <span className={`text-xs font-bold font-display ${isActive ? colors.text : "text-slate-600"}`}>
                        {step.number}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-display font-semibold mb-1 transition-colors ${
                          isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed transition-colors ${
                          isActive ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {step.summary}
                      </p>
                    </div>

                    {/* Active indicator */}
                    {isActive && (
                      <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${colors.bg}`} />
                    )}
                  </div>

                  {/* Progress bar */}
                  {isActive && (
                    <div className="mt-4 h-0.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${colors.bg} rounded-full`}
                        style={{
                          animation: "progressBar 4s linear forwards",
                          width: "0%",
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Detail panel */}
          <div
            className="lg:sticky lg:top-24"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)",
              transition: "opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s",
            }}
          >
            {steps.map((step, i) => {
              const Icon = step.icon;
              const colors = colorVariants[step.color];
              if (i !== activeStep) return null;

              return (
                <div
                  key={step.number}
                  className="rounded-3xl border border-white/10 bg-white/5 p-8 lg:p-10"
                  style={{ animation: "fadeIn 0.4s ease" }}
                >
                  {/* Big number in background */}
                  <div className="relative mb-6">
                    <span
                      className={`font-display text-[120px] font-black leading-none select-none absolute -top-4 -left-2 ${colors.number} opacity-10`}
                    >
                      {step.number}
                    </span>
                    <div
                      className={`relative w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-300 text-base leading-relaxed mb-6">{step.summary}</p>
                  <p className="text-slate-400 text-sm leading-relaxed border-t border-white/10 pt-5">
                    {step.detail}
                  </p>

                  {/* Indicator dots */}
                  <div className="flex items-center gap-2 mt-8">
                    {steps.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        onClick={() => setActiveStep(dotIdx)}
                        className={`rounded-full transition-all ${
                          dotIdx === activeStep
                            ? `w-6 h-2 ${colors.bg}`
                            : "w-2 h-2 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progressBar {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
