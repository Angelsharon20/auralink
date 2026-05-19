"use client";

import { useState, useEffect, useRef } from "react";
import {
  Zap,
  Globe,
  TrendingUp,
  Dumbbell,
  ChevronRight,
  MapPin,
  DollarSign,
  Users,
  Calendar,
  Clock,
  Flame,
  Leaf,
  Target,
  BarChart2,
  Layers,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Circle,
  Star,
  Activity,
  Utensils,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SampleKey = "pitch" | "launch" | "fitness" | null;

// ─── Sample Intents ────────────────────────────────────────────────────────────

const SAMPLES: Record<
  Exclude<SampleKey, null>,
  { label: string; icon: React.ElementType; text: string }
> = {
  pitch: {
    label: "Investor Pitch + Travel",
    icon: Globe,
    text: `Structure a Series A investor pitch deck for a climate-tech startup that also integrates a 10-day Asia roadshow itinerary. I need the narrative arc, key financial slides, and a city-by-city meeting schedule across Tokyo, Singapore, and Seoul — including flight logistics and hotel recommendations for each leg.`,
  },
  launch: {
    label: "Product Launch Strategy",
    icon: TrendingUp,
    text: `Design a full 90-day product launch strategy for a B2B SaaS analytics platform entering the mid-market. Include pre-launch hype building, launch week execution, post-launch retention loops, PR milestones, and success KPIs for each phase. Make it interactive and sequenced.`,
  },
  fitness: {
    label: "Fitness Routine + Meal Plan",
    icon: Dumbbell,
    text: `Create a 6-week hybrid strength and endurance program for a 32-year-old intermediate athlete training 5 days per week, paired with a high-protein Mediterranean meal plan. Include progressive overload structure, macros breakdown, and weekly check-in metrics.`,
  },
};

// ─── Sub-components ────────────────────────────────────────────────────────────

function GlowDot({ delay = 0 }: { delay?: number }) {
  return (
    <span
      className="inline-block w-1 h-1 rounded-full bg-emerald-400"
      style={{
        animation: `pulse 2s ease-in-out ${delay}s infinite`,
        boxShadow: "0 0 6px #34d399",
      }}
    />
  );
}

// ── PITCH PANEL ────────────────────────────────────────────────────────────────

const PITCH_DECK = [
  { slide: "01", title: "The Climate Crisis as Market Opportunity", tag: "Hook" },
  { slide: "02", title: "Problem — $4.2T in Stranded Carbon Assets", tag: "Problem" },
  { slide: "03", title: "Our Solution — AI-Powered Carbon Intelligence", tag: "Solution" },
  { slide: "04", title: "Product Demo & Core Differentiators", tag: "Product" },
  { slide: "05", title: "Market Size — $890B TAM by 2031", tag: "Market" },
  { slide: "06", title: "Revenue Model & Unit Economics", tag: "Financials" },
  { slide: "07", title: "Traction — $2.4M ARR, 340% YoY", tag: "Proof" },
  { slide: "08", title: "Ask — $18M Series A", tag: "The Ask" },
];

const ROADSHOW = [
  {
    city: "Tokyo",
    country: "Japan",
    days: "Day 1–3",
    meetings: ["SoftBank Vision Fund", "MUFG Innovation", "Toyota Ventures"],
    hotel: "Aman Tokyo",
    flight: "JFK → HND · 14h",
    color: "from-blue-500/20 to-cyan-500/10",
    accent: "#67e8f9",
  },
  {
    city: "Singapore",
    country: "Singapore",
    days: "Day 4–7",
    meetings: ["Temasek Holdings", "GIC Private", "Vertex Ventures"],
    hotel: "Marina Bay Sands",
    flight: "HND → SIN · 7h",
    color: "from-violet-500/20 to-purple-500/10",
    accent: "#c084fc",
  },
  {
    city: "Seoul",
    country: "South Korea",
    days: "Day 8–10",
    meetings: ["Kakao Ventures", "Samsung Next", "Korea Investment Partners"],
    hotel: "Park Hyatt Seoul",
    flight: "SIN → ICN · 6h 30m",
    color: "from-emerald-500/20 to-teal-500/10",
    accent: "#34d399",
  },
];

function PitchPanel({ visible }: { visible: boolean }) {
  const [activeCity, setActiveCity] = useState(0);
  const [activeSlide, setActiveSlide] = useState<number | null>(null);

  return (
    <div
      className={`h-full flex flex-col gap-5 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-[0.25em] text-emerald-400/70 uppercase font-mono">
            Series A · Climate Tech
          </p>
          <h2 className="text-lg font-semibold text-white/90 tracking-tight mt-0.5">
            Investor Deck + Asia Roadshow
          </h2>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5">
          <GlowDot />
          <span className="text-[10px] font-mono text-emerald-400">LIVE DRAFT</span>
        </div>
      </div>

      {/* Pitch Deck Grid */}
      <div>
        <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono mb-2">
          Deck Structure — 8 Slides
        </p>
        <div className="grid grid-cols-2 gap-2">
          {PITCH_DECK.map((s, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(activeSlide === i ? null : i)}
              className={`group text-left p-3 rounded-lg border transition-all duration-300 ${
                activeSlide === i
                  ? "border-emerald-400/50 bg-emerald-400/8 shadow-[0_0_20px_rgba(52,211,153,0.1)]"
                  : "border-white/5 bg-white/2 hover:border-white/15 hover:bg-white/4"
              }`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-mono text-emerald-400/50">{s.slide}</span>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase tracking-wider ${
                    activeSlide === i
                      ? "bg-emerald-400/20 text-emerald-300"
                      : "bg-white/5 text-white/30"
                  }`}
                >
                  {s.tag}
                </span>
              </div>
              <p className="text-[11px] text-white/70 mt-1.5 leading-snug group-hover:text-white/90 transition-colors">
                {s.title}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Roadshow Cities */}
      <div className="flex-1">
        <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono mb-2">
          Roadshow Itinerary
        </p>

        {/* City Tabs */}
        <div className="flex gap-2 mb-3">
          {ROADSHOW.map((c, i) => (
            <button
              key={i}
              onClick={() => setActiveCity(i)}
              className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all duration-300 border ${
                activeCity === i
                  ? "border-emerald-400/40 text-emerald-300 bg-emerald-400/8 shadow-[0_0_12px_rgba(52,211,153,0.1)]"
                  : "border-white/5 text-white/30 hover:text-white/60 hover:border-white/15"
              }`}
            >
              {c.city}
            </button>
          ))}
        </div>

        {/* City Detail */}
        {ROADSHOW.map((c, i) => (
          <div
            key={i}
            className={`transition-all duration-500 ${
              activeCity === i ? "opacity-100" : "opacity-0 hidden"
            }`}
          >
            <div
              className={`rounded-xl border border-white/8 bg-gradient-to-br ${c.color} p-4`}
              style={{ boxShadow: `0 0 30px ${c.accent}10` }}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-base font-semibold text-white">{c.city}</p>
                  <p className="text-[10px] text-white/40 font-mono">{c.days}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-white/50 font-mono flex items-center gap-1.5">
                    <MapPin size={9} /> {c.hotel}
                  </p>
                  <p className="text-[10px] text-white/40 font-mono mt-0.5">{c.flight}</p>
                </div>
              </div>
              <div className="space-y-1.5">
                {c.meetings.map((m, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-2.5 p-2 rounded-lg bg-black/20 border border-white/5"
                  >
                    <Users size={9} style={{ color: c.accent }} />
                    <span className="text-[11px] text-white/70">{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── LAUNCH PANEL ───────────────────────────────────────────────────────────────

const PHASES = [
  {
    phase: "Phase 01",
    title: "Pre-Launch Ignition",
    weeks: "Weeks 1–4",
    color: "#f59e0b",
    tasks: [
      "Beta cohort onboarding (50 design partners)",
      "Teaser landing page + waitlist funnel",
      "LinkedIn thought leadership series (8 posts)",
      "Product Hunt upcoming page submission",
      "Press embargo outreach to 12 journalists",
    ],
    kpi: "2,500 waitlist signups",
    status: "complete",
  },
  {
    phase: "Phase 02",
    title: "Launch Week Detonation",
    weeks: "Weeks 5–6",
    color: "#34d399",
    tasks: [
      "Public launch on Product Hunt (Day 1)",
      "TechCrunch exclusive feature story",
      "Live demo webinar (target: 800 attendees)",
      "Partner co-announcements (3 integrations)",
      "Founder AMA on Reddit r/SaaS",
    ],
    kpi: "500 trial activations",
    status: "active",
  },
  {
    phase: "Phase 03",
    title: "Retention Acceleration",
    weeks: "Weeks 7–10",
    color: "#818cf8",
    tasks: [
      "In-app onboarding optimization (30-day CSAT)",
      "Power user community (Slack/Discord)",
      "G2 review campaign (target 50 reviews)",
      "Case study production (3 design partners)",
      "Expansion outreach to churned trials",
    ],
    kpi: "40% trial → paid conversion",
    status: "upcoming",
  },
  {
    phase: "Phase 04",
    title: "Growth Compounding",
    weeks: "Weeks 11–13",
    color: "#fb7185",
    tasks: [
      "Referral program launch (2-sided incentive)",
      "SEO content blitz (20 long-form pieces)",
      "Channel partner onboarding (3 agencies)",
      "Series A narrative alignment with launch data",
      "90-day retrospective & OKR reset",
    ],
    kpi: "$50K MRR",
    status: "upcoming",
  },
];

function LaunchPanel({ visible }: { visible: boolean }) {
  const [activePhase, setActivePhase] = useState(0);
  const [checkedTasks, setCheckedTasks] = useState<Set<string>>(new Set());

  const toggleTask = (key: string) => {
    setCheckedTasks((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  return (
    <div
      className={`h-full flex flex-col gap-5 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-[0.25em] text-emerald-400/70 uppercase font-mono">
            90-Day · B2B SaaS
          </p>
          <h2 className="text-lg font-semibold text-white/90 tracking-tight mt-0.5">
            Product Launch Strategy
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          {["W1", "W2", "W3", "W4"].map((w) => (
            <div key={w} className="w-6 h-1 rounded-full bg-emerald-400/30" />
          ))}
          <div className="w-6 h-1 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px #34d399" }} />
          {["W6", "W7"].map((w) => (
            <div key={w} className="w-6 h-1 rounded-full bg-white/10" />
          ))}
        </div>
      </div>

      {/* Timeline Nodes */}
      <div className="relative">
        <div className="absolute left-5 top-5 bottom-5 w-px bg-gradient-to-b from-amber-400 via-emerald-400 via-indigo-400 to-rose-400 opacity-30" />
        <div className="space-y-2">
          {PHASES.map((p, i) => (
            <button
              key={i}
              onClick={() => setActivePhase(i)}
              className={`relative w-full text-left pl-12 pr-4 py-3 rounded-xl border transition-all duration-300 ${
                activePhase === i
                  ? "border-white/15 bg-white/4"
                  : "border-transparent hover:border-white/8 hover:bg-white/2"
              }`}
            >
              {/* Node */}
              <div
                className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                  activePhase === i ? "scale-125" : "scale-100"
                }`}
                style={{
                  borderColor: p.color,
                  backgroundColor: activePhase === i ? p.color : "transparent",
                  boxShadow: activePhase === i ? `0 0 12px ${p.color}` : "none",
                }}
              />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-mono" style={{ color: p.color }}>
                    {p.phase} · {p.weeks}
                  </p>
                  <p className="text-[12px] font-medium text-white/80 mt-0.5">{p.title}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                      p.status === "complete"
                        ? "bg-amber-400/15 text-amber-300"
                        : p.status === "active"
                        ? "bg-emerald-400/15 text-emerald-300"
                        : "bg-white/5 text-white/30"
                    }`}
                  >
                    {p.status}
                  </span>
                  <ChevronRight
                    size={12}
                    className={`text-white/30 transition-transform duration-200 ${
                      activePhase === i ? "rotate-90 text-white/60" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Expanded Tasks */}
              {activePhase === i && (
                <div className="mt-3 space-y-1.5">
                  {p.tasks.map((t, j) => {
                    const key = `${i}-${j}`;
                    const done = checkedTasks.has(key);
                    return (
                      <div
                        key={j}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTask(key);
                        }}
                        className="flex items-start gap-2.5 cursor-pointer group"
                      >
                        {done ? (
                          <CheckCircle2 size={11} className="mt-0.5 shrink-0" style={{ color: p.color }} />
                        ) : (
                          <Circle size={11} className="mt-0.5 shrink-0 text-white/20 group-hover:text-white/50 transition-colors" />
                        )}
                        <span
                          className={`text-[11px] leading-relaxed transition-colors ${
                            done ? "line-through text-white/25" : "text-white/60 group-hover:text-white/80"
                          }`}
                        >
                          {t}
                        </span>
                      </div>
                    );
                  })}
                  <div
                    className="mt-3 flex items-center gap-2 px-3 py-2 rounded-lg"
                    style={{ backgroundColor: `${p.color}12`, border: `1px solid ${p.color}25` }}
                  >
                    <Target size={10} style={{ color: p.color }} />
                    <span className="text-[10px] font-mono" style={{ color: p.color }}>
                      KPI Target: {p.kpi}
                    </span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── FITNESS PANEL ──────────────────────────────────────────────────────────────

const WEEK_SCHEDULE = [
  { day: "Mon", type: "Strength", focus: "Upper Push", duration: "60m", intensity: 85 },
  { day: "Tue", type: "Endurance", focus: "Zone 2 Run", duration: "45m", intensity: 60 },
  { day: "Wed", type: "Strength", focus: "Lower Body", duration: "65m", intensity: 90 },
  { day: "Thu", type: "Recovery", focus: "Mobility", duration: "30m", intensity: 30 },
  { day: "Fri", type: "Strength", focus: "Upper Pull", duration: "60m", intensity: 80 },
  { day: "Sat", type: "Endurance", focus: "Long Run", duration: "75m", intensity: 65 },
  { day: "Sun", type: "Rest", focus: "Active Rest", duration: "—", intensity: 0 },
];

const MEALS = [
  { meal: "Breakfast", name: "Greek Yogurt Power Bowl", cal: 520, protein: 42, carbs: 48, fat: 14, emoji: "🥣" },
  { meal: "Lunch", name: "Grilled Salmon + Quinoa", cal: 680, protein: 52, carbs: 55, fat: 22, emoji: "🐟" },
  { meal: "Snack", name: "Almonds + Whey Shake", cal: 310, protein: 28, carbs: 18, fat: 12, emoji: "🥤" },
  { meal: "Dinner", name: "Chicken Souvlaki + Roasted Veg", cal: 590, protein: 48, carbs: 42, fat: 18, emoji: "🍗" },
];

function FitnessPanel({ visible }: { visible: boolean }) {
  const [view, setView] = useState<"training" | "nutrition">("training");
  const [activeDay, setActiveDay] = useState(0);

  const typeColor: Record<string, string> = {
    Strength: "#34d399",
    Endurance: "#60a5fa",
    Recovery: "#f59e0b",
    Rest: "#6b7280",
  };

  const totalCal = MEALS.reduce((s, m) => s + m.cal, 0);
  const totalProtein = MEALS.reduce((s, m) => s + m.protein, 0);

  return (
    <div
      className={`h-full flex flex-col gap-5 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-[0.25em] text-emerald-400/70 uppercase font-mono">
            6-Week · Hybrid Program
          </p>
          <h2 className="text-lg font-semibold text-white/90 tracking-tight mt-0.5">
            Fitness + Nutrition OS
          </h2>
        </div>
        <div className="flex bg-white/4 border border-white/8 rounded-lg p-0.5">
          {(["training", "nutrition"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded-md text-[10px] font-mono uppercase tracking-wider transition-all duration-200 ${
                view === v
                  ? "bg-emerald-400 text-black font-semibold"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              {v === "training" ? (
                <span className="flex items-center gap-1">
                  <Dumbbell size={9} /> Train
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <Utensils size={9} /> Fuel
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "Weeks", value: "6", icon: Calendar, color: "#34d399" },
          { label: "Days/Wk", value: "5", icon: Flame, color: "#f59e0b" },
          { label: "Protein/day", value: `${totalProtein}g`, icon: Activity, color: "#60a5fa" },
          { label: "Calories", value: totalCal.toLocaleString(), icon: Zap, color: "#c084fc" },
        ].map((s, i) => (
          <div key={i} className="p-2.5 rounded-xl border border-white/6 bg-white/2">
            <s.icon size={11} style={{ color: s.color }} className="mb-1.5" />
            <p className="text-sm font-semibold text-white">{s.value}</p>
            <p className="text-[9px] text-white/30 font-mono uppercase">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Training View */}
      {view === "training" && (
        <div className="flex-1 flex flex-col gap-3">
          <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono">
            Week 3 · Training Schedule
          </p>

          {/* Day Selector */}
          <div className="flex gap-1.5">
            {WEEK_SCHEDULE.map((d, i) => (
              <button
                key={i}
                onClick={() => setActiveDay(i)}
                className={`flex-1 py-2 rounded-lg transition-all duration-200 border ${
                  activeDay === i
                    ? "border-transparent"
                    : "border-white/5 hover:border-white/15"
                }`}
                style={
                  activeDay === i
                    ? {
                        backgroundColor: `${typeColor[d.type]}15`,
                        borderColor: `${typeColor[d.type]}40`,
                        boxShadow: `0 0 12px ${typeColor[d.type]}18`,
                      }
                    : {}
                }
              >
                <p className="text-[9px] font-mono text-white/40">{d.day}</p>
                <div
                  className="w-1.5 h-1.5 rounded-full mx-auto mt-1"
                  style={{
                    backgroundColor: d.type === "Rest" ? "#374151" : typeColor[d.type],
                    boxShadow: d.type !== "Rest" && activeDay === i ? `0 0 6px ${typeColor[d.type]}` : "none",
                  }}
                />
              </button>
            ))}
          </div>

          {/* Selected Day Detail */}
          {(() => {
            const d = WEEK_SCHEDULE[activeDay];
            return (
              <div
                className="flex-1 rounded-xl border p-4 transition-all duration-300"
                style={{
                  borderColor: `${typeColor[d.type]}30`,
                  background: `linear-gradient(135deg, ${typeColor[d.type]}08, transparent)`,
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xl font-bold text-white">{d.focus}</p>
                    <p className="text-[10px] font-mono mt-0.5" style={{ color: typeColor[d.type] }}>
                      {d.type} · {d.duration}
                    </p>
                  </div>
                  <div
                    className="w-12 h-12 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: `${typeColor[d.type]}60` }}
                  >
                    <span className="text-sm font-mono font-bold" style={{ color: typeColor[d.type] }}>
                      {d.intensity}%
                    </span>
                  </div>
                </div>

                {/* Intensity Bar */}
                <div className="mb-4">
                  <p className="text-[9px] text-white/30 font-mono uppercase mb-1.5">Intensity Target</p>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${d.intensity}%`,
                        backgroundColor: typeColor[d.type],
                        boxShadow: `0 0 8px ${typeColor[d.type]}`,
                      }}
                    />
                  </div>
                </div>

                {d.type !== "Rest" && d.type !== "Recovery" && (
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Warm-up", val: "10 min" },
                      { label: "Main Work", val: "40 min" },
                      { label: "Cool-down", val: "10 min" },
                    ].map((s, i) => (
                      <div key={i} className="p-2 rounded-lg bg-black/30 border border-white/5 text-center">
                        <p className="text-[9px] text-white/30 font-mono">{s.label}</p>
                        <p className="text-[11px] text-white/70 mt-0.5 font-medium">{s.val}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Nutrition View */}
      {view === "nutrition" && (
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono">
              Daily Mediterranean Template
            </p>
            <p className="text-[10px] font-mono text-emerald-400">{totalCal} kcal total</p>
          </div>

          <div className="space-y-2">
            {MEALS.map((m, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl border border-white/6 bg-white/2 hover:border-white/12 hover:bg-white/4 transition-all duration-200"
              >
                <span className="text-2xl">{m.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[9px] font-mono text-emerald-400/70 uppercase">{m.meal}</p>
                    <p className="text-[10px] font-mono text-white/40">{m.cal} kcal</p>
                  </div>
                  <p className="text-[12px] text-white/80 font-medium truncate">{m.name}</p>
                  <div className="flex gap-3 mt-1.5">
                    {[
                      { label: "P", val: m.protein, color: "#34d399" },
                      { label: "C", val: m.carbs, color: "#60a5fa" },
                      { label: "F", val: m.fat, color: "#f59e0b" },
                    ].map((n) => (
                      <div key={n.label} className="flex items-center gap-1">
                        <span className="text-[8px] font-mono font-bold" style={{ color: n.color }}>
                          {n.label}
                        </span>
                        <span className="text-[9px] font-mono text-white/40">{n.val}g</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Macro Ring Summary */}
          <div className="p-3 rounded-xl border border-white/6 bg-white/2">
            <p className="text-[9px] font-mono text-white/30 uppercase mb-2">Daily Macro Split</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Protein", pct: "35%", g: `${totalProtein}g`, color: "#34d399" },
                { label: "Carbs", pct: "40%", g: "163g", color: "#60a5fa" },
                { label: "Fat", pct: "25%", g: "66g", color: "#f59e0b" },
              ].map((m) => (
                <div key={m.label} className="text-center">
                  <p className="text-sm font-bold" style={{ color: m.color }}>
                    {m.pct}
                  </p>
                  <p className="text-[9px] font-mono text-white/30">{m.label}</p>
                  <p className="text-[10px] font-mono text-white/50 mt-0.5">{m.g}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── EMPTY STATE ─────────────────────────────────────────────────────────────────

function EmptyCanvas() {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-6 select-none">
      {/* Animated Orb */}
      <div className="relative">
        <div
          className="w-24 h-24 rounded-full border border-emerald-400/20"
          style={{ animation: "spin 20s linear infinite" }}
        />
        <div
          className="absolute inset-3 rounded-full border border-emerald-400/10"
          style={{ animation: "spin 12s linear infinite reverse" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Cpu size={20} className="text-emerald-400/40" />
        </div>
        <div
          className="absolute -inset-4 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(52,211,153,0.06) 0%, transparent 70%)",
            animation: "pulse 3s ease-in-out infinite",
          }}
        />
      </div>

      <div className="text-center space-y-2">
        <p className="text-white/20 text-sm font-mono tracking-widest uppercase">Ambient Canvas</p>
        <p className="text-white/10 text-xs max-w-48 leading-relaxed">
          Your intent will shape the structure here
        </p>
      </div>

      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(52,211,153,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function AuraLink() {
  const [inputText, setInputText] = useState("");
  const [activeKey, setActiveKey] = useState<SampleKey>(null);
  const [animating, setAnimating] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSample = (key: Exclude<SampleKey, null>) => {
    if (animating) return;
    setAnimating(true);
    setActiveKey(null);
    setInputText("");

    setTimeout(() => {
      setInputText(SAMPLES[key].text);
      setActiveKey(key);
      setAnimating(false);
    }, 200);
  };

  const handleInput = (val: string) => {
    setInputText(val);
    if (!val.trim()) setActiveKey(null);
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [inputText]);

  const charCount = inputText.length;

  return (
    <div
      className="min-h-screen bg-black text-white overflow-hidden"
      style={{ fontFamily: "'DM Mono', 'Fira Code', monospace" }}
    >
      {/* Global font import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Syne:wght@400;600;700;800&display=swap');

        * { box-sizing: border-box; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(52,211,153,0.2); border-radius: 99px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(52,211,153,0.4); }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.98); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes scanline {
          0% { top: -2px; }
          100% { top: 100%; }
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(52,211,153,0.15), 0 0 40px rgba(52,211,153,0.05); }
          50% { box-shadow: 0 0 30px rgba(52,211,153,0.25), 0 0 60px rgba(52,211,153,0.1); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .font-display { font-family: 'Syne', sans-serif; }
        .font-mono { font-family: 'DM Mono', 'Fira Code', monospace; }

        .glow-border {
          animation: glow-pulse 4s ease-in-out infinite;
        }

        .shimmer-text {
          background: linear-gradient(90deg, #34d399 0%, #6ee7b7 40%, #a7f3d0 50%, #6ee7b7 60%, #34d399 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        textarea { resize: none; }
        textarea::placeholder { color: rgba(255,255,255,0.15); }
      `}</style>

      {/* Scanline overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden opacity-[0.03]">
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            height: "2px",
            background: "linear-gradient(transparent, rgba(52,211,153,0.8), transparent)",
            animation: "scanline 8s linear infinite",
          }}
        />
      </div>

      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient glow blobs */}
      <div
        className="fixed top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(52,211,153,0.04) 0%, transparent 70%)",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="fixed bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(96,165,250,0.03) 0%, transparent 70%)",
          transform: "translate(50%, 50%)",
        }}
      />

      {/* ── Main Layout ────────────────────────────────────────────── */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-8 py-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center border border-emerald-400/30"
              style={{ background: "linear-gradient(135deg, rgba(52,211,153,0.2), rgba(52,211,153,0.05))" }}
            >
              <Zap size={13} className="text-emerald-400" />
            </div>
            <span className="font-display text-base font-700 tracking-wide text-white">
              Aura<span className="shimmer-text">Link</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-4">
              {["Model", "Memory", "Canvas"].map((item) => (
                <span key={item} className="text-[10px] font-mono text-white/20 hover:text-white/50 cursor-pointer transition-colors uppercase tracking-widest">
                  {item}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/8 bg-white/2">
              <GlowDot />
              <GlowDot delay={0.4} />
              <GlowDot delay={0.8} />
              <span className="text-[9px] font-mono text-white/30 ml-1">CLAUDE SONNET</span>
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 flex overflow-hidden" style={{ height: "calc(100vh - 72px)" }}>
          {/* ── LEFT PANEL ──────────────────────────────────────────── */}
          <div
            className="w-[42%] min-w-[340px] flex flex-col border-r border-white/5 glow-border"
            style={{ borderRightColor: "rgba(52,211,153,0.08)" }}
          >
            {/* Panel Header */}
            <div className="px-7 pt-7 pb-5 border-b border-white/4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1 h-4 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px #34d399" }} />
                <p className="text-[10px] font-mono text-emerald-400/70 uppercase tracking-[0.25em]">
                  Intent Input
                </p>
              </div>
              <p className="text-[11px] text-white/20 font-mono pl-3 mt-0.5">
                Describe what you need. Anything.
              </p>
            </div>

            {/* Sample Buttons */}
            <div className="px-7 py-4 border-b border-white/4">
              <p className="text-[9px] font-mono text-white/20 uppercase tracking-widest mb-3">
                Sample Intents
              </p>
              <div className="flex flex-col gap-2">
                {(Object.entries(SAMPLES) as [Exclude<SampleKey, null>, (typeof SAMPLES)[Exclude<SampleKey, null>]][]).map(
                  ([key, sample]) => {
                    const Icon = sample.icon;
                    const isActive = activeKey === key;
                    return (
                      <button
                        key={key}
                        onClick={() => handleSample(key)}
                        disabled={animating}
                        className={`group flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all duration-300 disabled:opacity-50 ${
                          isActive
                            ? "border-emerald-400/40 bg-emerald-400/8 shadow-[0_0_20px_rgba(52,211,153,0.1)]"
                            : "border-white/6 bg-white/2 hover:border-white/15 hover:bg-white/4"
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 shrink-0 ${
                            isActive ? "bg-emerald-400/20" : "bg-white/5 group-hover:bg-white/8"
                          }`}
                        >
                          <Icon
                            size={13}
                            className={`transition-colors duration-300 ${
                              isActive ? "text-emerald-400" : "text-white/40 group-hover:text-white/70"
                            }`}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-mono transition-colors duration-300 ${
                            isActive ? "text-emerald-300" : "text-white/50 group-hover:text-white/80"
                          }`}
                        >
                          {sample.label}
                        </span>
                        <ArrowRight
                          size={10}
                          className={`ml-auto transition-all duration-300 ${
                            isActive ? "text-emerald-400 translate-x-0" : "text-white/20 -translate-x-1 group-hover:translate-x-0 group-hover:text-white/40"
                          }`}
                        />
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Textarea */}
            <div className="flex-1 flex flex-col px-7 pt-5 pb-6 overflow-hidden">
              <div
                className={`flex-1 relative rounded-2xl border transition-all duration-500 overflow-hidden ${
                  inputText
                    ? "border-emerald-400/20 shadow-[0_0_30px_rgba(52,211,153,0.06)]"
                    : "border-white/6"
                }`}
              >
                {/* Corner ornaments */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-emerald-400/30 rounded-tl-2xl pointer-events-none" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-emerald-400/30 rounded-tr-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-emerald-400/30 rounded-bl-2xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-emerald-400/30 rounded-br-2xl pointer-events-none" />

                <textarea
                  ref={textareaRef}
                  value={inputText}
                  onChange={(e) => handleInput(e.target.value)}
                  placeholder="e.g. Design a 90-day launch plan for my SaaS product targeting mid-market CFOs..."
                  className="w-full h-full min-h-full bg-transparent p-5 text-[12px] leading-relaxed text-white/75 font-mono outline-none border-none placeholder:text-white/15"
                  style={{ minHeight: "200px" }}
                />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-3">
                  {inputText ? (
                    <button
                      onClick={() => { setInputText(""); setActiveKey(null); }}
                      className="text-[9px] font-mono text-white/20 hover:text-white/50 transition-colors uppercase tracking-widest"
                    >
                      Clear
                    </button>
                  ) : null}
                </div>
                <span className="text-[9px] font-mono text-white/15">
                  {charCount > 0 ? `${charCount} chars` : "ready"}
                </span>
              </div>
            </div>
          </div>

          {/* ── RIGHT PANEL ─────────────────────────────────────────── */}
          <div className="flex-1 relative overflow-hidden">
            {/* Panel Header */}
            <div className="absolute top-0 left-0 right-0 px-8 pt-7 pb-5 border-b border-white/4 z-10 bg-black/90 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-4 rounded-full bg-white/10" />
                  <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.25em]">
                    Ambient Canvas
                  </p>
                </div>
                {activeKey && (
                  <div className="flex items-center gap-2">
                    <div
                      className="h-px flex-1 w-16 bg-gradient-to-r from-transparent to-emerald-400/30"
                    />
                    <span className="text-[9px] font-mono text-emerald-400/50 uppercase tracking-widest">
                      {activeKey === "pitch"
                        ? "Pitch · Travel"
                        : activeKey === "launch"
                        ? "Product · Strategy"
                        : "Fitness · Nutrition"}
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 6px #34d399" }} />
                  </div>
                )}
              </div>
            </div>

            {/* Canvas Content */}
            <div className="absolute inset-0 top-[72px] overflow-y-auto px-8 py-6">
              <div
                className={`transition-all duration-300 ${animating ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
              >
                {!activeKey && <EmptyCanvas />}
                {activeKey === "pitch" && <PitchPanel visible={!animating} />}
                {activeKey === "launch" && <LaunchPanel visible={!animating} />}
                {activeKey === "fitness" && <FitnessPanel visible={!animating} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
