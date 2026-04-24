"use client";
import { useRef, useState, useEffect } from "react";

const academicPartners = [
  { label: "IIT Delhi", abbr: "IIT", type: "IIT" },
  { label: "IIT Bombay", abbr: "IIT", type: "IIT" },
  { label: "IIT Kanpur", abbr: "IIT", type: "IIT" },
  { label: "IIT Madras", abbr: "IIT", type: "IIT" },
  { label: "IIT Roorkee", abbr: "IIT", type: "IIT" },
  { label: "IIM Bangalore", abbr: "IIM", type: "IIM" },
  { label: "IIM Kozhikode", abbr: "IIM", type: "IIM" },
  { label: "IIM Lucknow", abbr: "IIM", type: "IIM" },
  { label: "Great Lakes", abbr: "GL", type: "Global" },
  { label: "NUS Singapore", abbr: "NUS", type: "Global" },
  { label: "MIT xPRO", abbr: "MIT", type: "Global" },
];

const industryPartners = [
  { label: "Google", abbr: "G", type: "Industry" },
  { label: "Microsoft", abbr: "MS", type: "Industry" },
  { label: "Amazon AWS", abbr: "AWS", type: "Industry" },
  { label: "IBM", abbr: "IBM", type: "Industry" },
  { label: "Tableau", abbr: "TB", type: "Industry" },
  { label: "Salesforce", abbr: "SF", type: "Industry" },
  { label: "Oracle", abbr: "ORC", type: "Industry" },
  { label: "Meta", abbr: "META", type: "Industry" },
];

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  IIT: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-100" },
  IIM: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-100" },
  Global: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-100" },
  Industry: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-100" },
};

function PartnerBadge({ partner }: { partner: typeof academicPartners[0] }) {
  const colors = typeColors[partner.type];
  return (
    <div
      className={`flex-shrink-0 flex items-center gap-2.5 px-5 py-3 rounded-xl border ${colors.border} ${colors.bg} mx-2`}
    >
      <div
        className={`w-8 h-8 rounded-lg ${colors.bg} border ${colors.border} flex items-center justify-center`}
      >
        <span className={`text-[10px] font-bold ${colors.text}`}>{partner.abbr}</span>
      </div>
      <div>
        <p className={`text-sm font-semibold ${colors.text} whitespace-nowrap`}>{partner.label}</p>
        <p className="text-[10px] text-gray-400">{partner.type}</p>
      </div>
    </div>
  );
}

export default function PartnersSection() {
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

  const allAcademic = [...academicPartners, ...academicPartners];
  const allIndustry = [...industryPartners, ...industryPartners];

  return (
    <section id="partners" className="py-24 bg-gray-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        {/* Header */}
        <div
          ref={ref}
          className="text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500 mb-3">
            Academic & Industry Partners
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Built on world-class institutions.
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-4">
            Our programs are co-designed and certified by India's most prestigious academic
            institutions and global technology leaders.
          </p>
        </div>

        {/* Stats */}
        <div
          className="flex items-center justify-center gap-8 mt-8"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s ease 0.3s",
          }}
        >
          {[
            { value: "50+", label: "Partner Institutions" },
            { value: "200+", label: "Certified Programs" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-indigo-600">{s.value}</p>
              <p className="text-sm text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee row 1 — academic partners */}
      <div className="relative w-full overflow-hidden mb-4">
        <div className="flex" style={{ animation: "marquee 35s linear infinite" }}>
          {allAcademic.map((p, i) => (
            <PartnerBadge key={`${p.label}-${i}`} partner={p} />
          ))}
        </div>
      </div>

      {/* Marquee row 2 — industry partners (reverse) */}
      <div className="relative w-full overflow-hidden">
        <div className="flex" style={{ animation: "marquee 28s linear infinite reverse" }}>
          {allIndustry.map((p, i) => (
            <PartnerBadge key={`${p.label}-${i}`} partner={p} />
          ))}
        </div>
      </div>

      {/* Bottom note */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-2xl bg-white border border-gray-100 p-6 lg:p-8 flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-8 shadow-sm">
          <div className="flex-1">
            <h3 className="font-display font-semibold text-gray-900 mb-1">
              Academic excellence meets industry relevance.
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Every program on our platform carries the credential of a top-tier institution.
              No fluff. No self-certification. Real university partnerships, real accreditation.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 shadow-md transition-all"
          >
            Explore Programs
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
