"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Play, CheckCircle2, TrendingUp, Users, Star } from "lucide-react";

const trustBadges = [
  { icon: "🎓", text: "IIT & IIM Certified" },
  { icon: "⚡", text: "Go live in 2 weeks" },
  { icon: "📊", text: "Real-time analytics" },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    requestAnimationFrame(() => {
      el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white hero-grid pt-16">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div ref={heroRef}>
            {/* Trusted badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-semibold text-indigo-700 mb-6">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
              Trusted by 500+ Enterprise Organizations
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.08] tracking-tight mb-6">
              Build the Skills{" "}
              <span className="relative">
                <span className="text-gradient">Your Enterprise</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 10C50 4 150 1 298 8"
                    stroke="url(#grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="100%" stopColor="#7c3aed" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>{" "}
              Needs to Win.
            </h1>

            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
              India's most trusted enterprise learning platform. Partner with IITs, IIMs, and
              global universities to upskill your teams at scale — with measurable outcomes.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-semibold text-sm rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all duration-200"
              >
                Schedule a Free Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-gray-700 font-semibold text-sm rounded-xl border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200"
              >
                <span className="w-7 h-7 bg-indigo-50 rounded-full flex items-center justify-center">
                  <Play className="w-3 h-3 text-indigo-600 fill-indigo-600" />
                </span>
                See Platform Tour
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3">
              {trustBadges.map((b) => (
                <div
                  key={b.text}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gray-50 border border-gray-100 rounded-full text-xs font-medium text-gray-600"
                >
                  <span>{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard mockup */}
          <div className="hidden lg:block animate-float">
            <div className="relative">
              {/* Main card */}
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                      Enterprise Dashboard
                    </p>
                    <h3 className="font-display font-semibold text-gray-900 mt-0.5">
                      Q4 Learning Report
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 rounded-lg">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-xs font-semibold text-emerald-600">↑ 34% YoY</span>
                  </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: "Active Learners", value: "2,847", change: "+12%", color: "indigo" },
                    { label: "Avg. Score", value: "91.4", change: "+5.2", color: "violet" },
                    { label: "Completion", value: "96%", change: "+8%", color: "emerald" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100"
                    >
                      <p
                        className={`font-display font-bold text-xl text-${stat.color}-600`}
                      >
                        {stat.value}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{stat.label}</p>
                      <p className="text-[10px] font-semibold text-emerald-500 mt-0.5">
                        {stat.change}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Progress bars */}
                <div className="space-y-3">
                  {[
                    { label: "Data Science & AI", val: 89, color: "bg-indigo-500" },
                    { label: "Product Management", val: 76, color: "bg-violet-500" },
                    { label: "Leadership & Strategy", val: 92, color: "bg-emerald-500" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-600 font-medium">{item.label}</span>
                        <span className="text-gray-400">{item.val}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full`}
                          style={{ width: `${item.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {["A", "B", "C", "D", "E"].map((l, i) => (
                      <div
                        key={l}
                        className="w-7 h-7 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-semibold border-2 border-white"
                        style={{
                          background: `hsl(${220 + i * 20}, 70%, 55%)`,
                        }}
                      >
                        {l}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">+2,842 learners enrolled</span>
                </div>
              </div>

              {/* Floating badge 1 */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <span className="text-sm">🎓</span>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">IIT Certified</p>
                  <p className="text-xs font-semibold text-gray-800">500+ Programs</p>
                </div>
              </div>

              {/* Floating badge 2 */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Learner NPS Score</p>
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-semibold text-gray-800">98% Satisfaction</p>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 text-gray-300">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-gray-300 to-transparent" />
        </div>
      </div>
    </section>
  );
}
