"use client";
import { useState, useRef, useEffect } from "react";
import {
  BookOpen, BarChart3, Users, Layers, Route, Award, Cpu, Plug,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "World-Class Curriculum",
    desc: "Programs co-designed with IITs, IIMs, and global universities. Every course is rigorously structured for real-world applicability.",
    tag: "Popular",
    color: "indigo",
  },
  {
    icon: BarChart3,
    title: "Enterprise L&D Dashboard",
    desc: "Real-time analytics on learner progress, engagement metrics, and ROI reporting — all in one command center.",
    color: "violet",
  },
  {
    icon: Users,
    title: "Expert Mentor Network",
    desc: "1:1 live sessions with industry practitioners. Over 500 mentors across AI/ML, Data Science, Product, and Leadership.",
    color: "blue",
  },
  {
    icon: Layers,
    title: "Live Cohort Learning",
    desc: "Structured cohorts foster collaboration, accountability, and peer learning — driving completion rates above 94%.",
    color: "indigo",
  },
  {
    icon: Route,
    title: "Custom Learning Paths",
    desc: "Tailor programs to your organization's skill gaps, industry context, and strategic goals. No one-size-fits-all.",
    tag: "Popular",
    color: "violet",
  },
  {
    icon: Award,
    title: "Accredited Certificates",
    desc: "Globally recognized credentials from partner institutions. Verifiable, shareable, and career-defining.",
    color: "blue",
  },
  {
    icon: Cpu,
    title: "AI-Powered Personalization",
    desc: "Adaptive learning engine surfaces the right content at the right time, maximizing engagement and retention.",
    color: "indigo",
  },
  {
    icon: Plug,
    title: "Seamless HR Integration",
    desc: "Native integrations with Workday, SAP SuccessFactors, and major HRMS platforms for frictionless deployment.",
    color: "violet",
  },
];

const colorMap: Record<string, string> = {
  indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100",
  violet: "bg-violet-50 text-violet-600 group-hover:bg-violet-100",
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
};

export default function FeaturesSection() {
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

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500 mb-3">
            Platform Capabilities
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Everything your L&D team needs to scale.
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            From curriculum design to analytics — Accredian Enterprise is the operating system
            for ambitious learning organizations.
          </p>
        </div>

        {/* Feature grid */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative p-6 rounded-2xl border border-gray-100 hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300 cursor-pointer"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(30px)",
                  transition: `opacity 0.5s ease ${i * 60}ms, transform 0.5s ease ${i * 60}ms, box-shadow 0.2s`,
                }}
              >
                {feature.tag && (
                  <span className="absolute top-4 right-4 text-[10px] font-semibold px-2 py-0.5 bg-indigo-100 text-indigo-600 rounded-full">
                    {feature.tag}
                  </span>
                )}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors ${colorMap[feature.color]}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-gray-900 mb-2 text-[15px] leading-snug">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-3">{feature.desc}</p>
                <span className="text-xs font-semibold text-indigo-500 group-hover:text-indigo-700 transition-colors">
                  Learn more →
                </span>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Ready to see it all in action?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-semibold text-sm rounded-xl hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all"
          >
            Request a Platform Demo
          </a>
        </div>
      </div>
    </section>
  );
}
