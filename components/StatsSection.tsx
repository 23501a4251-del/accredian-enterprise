"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Enterprise Clients", desc: "Organizations trust Accredian" },
  { value: 50, suffix: "K+", label: "Learners Upskilled", desc: "Professionals transformed" },
  { value: 98, suffix: "%", label: "Satisfaction Rate", desc: "Learner satisfaction score" },
  { value: 500, suffix: "+", label: "Curated Programs", desc: "Across 15+ domains" },
  { value: 94, suffix: "%", label: "Completion Rate", desc: "Industry-leading outcome" },
  { value: 50, suffix: "+", label: "University Partners", desc: "IITs, IIMs & global institutions" },
];

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({ stat, animate }: { stat: typeof stats[0]; animate: boolean }) {
  const count = useCountUp(stat.value, 1800, animate);
  return (
    <div className="text-center group">
      <div className="font-display text-4xl lg:text-5xl font-bold text-indigo-600 mb-1 tabular-nums">
        {count}
        <span className="text-indigo-400">{stat.suffix}</span>
      </div>
      <p className="font-semibold text-gray-900 mb-1 text-sm lg:text-base">{stat.label}</p>
      <p className="text-sm text-gray-400">{stat.desc}</p>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-indigo-50/40" id="stats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500 mb-3">
            By the Numbers
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">
            The platform enterprises trust
          </h2>
        </div>

        {/* Stats grid */}
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="relative"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
              }}
            >
              {i < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-gray-200" />
              )}
              <StatCard stat={stat} animate={visible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
