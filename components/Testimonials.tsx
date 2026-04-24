"use client";
import { useRef, useState, useEffect } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team's velocity improved by 40%. The ROI is undeniable.",
    name: "Priya Sharma",
    title: "Chief People Officer",
    company: "Razorpay",
    initials: "PS",
    gradient: "from-indigo-500 to-violet-600",
    metric: "40%",
    metricLabel: "Team velocity improvement",
  },
  {
    quote:
      "The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers are now capable of leading ML projects independently.",
    name: "Vikram Nair",
    title: "VP of Engineering",
    company: "PhonePe",
    initials: "VN",
    gradient: "from-violet-500 to-blue-600",
    metric: "500+",
    metricLabel: "Engineers upskilled",
  },
  {
    quote:
      "We onboarded 300 managers across three geographies simultaneously. The enterprise dashboard made tracking trivially easy. Completion rates hit 96% — unprecedented for us.",
    name: "Ananya Krishnan",
    title: "Head of Learning & Development",
    company: "Infosys BPM",
    initials: "AK",
    gradient: "from-blue-500 to-emerald-500",
    metric: "96%",
    metricLabel: "Completion rate",
  },
  {
    quote:
      "The custom program Accredian designed for our product teams was exceptional. We've seen a marked improvement in how our PMs approach data-driven decision making.",
    name: "Rohan Mehta",
    title: "Director of Product",
    company: "Swiggy",
    initials: "RM",
    gradient: "from-orange-500 to-pink-600",
    metric: "3x",
    metricLabel: "Faster time-to-competency",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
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

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500 mb-3">
            Client Stories
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Trusted by India's fastest-growing companies.
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Hear from the L&D leaders and CHROs who transformed their organizations with
            Accredian Enterprise.
          </p>
        </div>

        {/* Desktop: 3-column grid */}
        <div
          ref={ref}
          className="hidden lg:grid grid-cols-3 gap-6"
        >
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={t.name}
              className="relative group rounded-2xl border border-gray-100 p-7 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 hover:-translate-y-1"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms, box-shadow 0.3s, translate 0.3s`,
              }}
            >
              {/* Quote icon */}
              <div className="mb-5">
                <Quote className="w-8 h-8 text-indigo-100" />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 leading-relaxed text-[15px] mb-6 italic">
                "{t.quote}"
              </p>

              {/* Metric highlight */}
              <div className="mb-5 px-4 py-3 bg-indigo-50 rounded-xl">
                <span className="font-display text-2xl font-bold text-indigo-600">{t.metric}</span>
                <p className="text-xs text-gray-400 mt-0.5">{t.metricLabel}</p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-sm font-semibold shadow-md`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">
                    {t.title} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="lg:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className="w-full flex-shrink-0 px-2">
                  <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
                    <Quote className="w-7 h-7 text-indigo-100 mb-4" />
                    <div className="flex gap-0.5 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
                    <div className="mb-4 px-3 py-2.5 bg-indigo-50 rounded-xl inline-block">
                      <span className="font-display text-xl font-bold text-indigo-600">{t.metric}</span>
                      <p className="text-[11px] text-gray-400">{t.metricLabel}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-xs font-semibold`}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                        <p className="text-xs text-gray-400">
                          {t.title} · {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all ${
                    i === active ? "w-5 h-2 bg-indigo-600" : "w-2 h-2 bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
