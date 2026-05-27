import { useState, useEffect, useRef } from "react";

// ─── CHECKOUT LINKS ───────────────────────────────────────────────────────────
const LINKS = {
  basic: "#checkout-basic",
  pro: "#checkout-pro",
  premium: "#checkout-premium",
};

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── ANIMATION WRAPPER ────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── GLASS CARD ───────────────────────────────────────────────────────────────
function Glass({ children, className = "", style = {} }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 ${className}`}
      style={{
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(6,8,15,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* LOGO PLACEHOLDER */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{ background: "linear-gradient(135deg,#2563eb,#1d4ed8)" }}
          >
            TM
          </div>
          <span className="font-bold text-white tracking-tight text-lg" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Trade Method Lab
          </span>
        </div>
        <a
          href={LINKS.pro}
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-200"
          style={{ background: "linear-gradient(135deg,#2563eb,#1d4ed8)" }}
        >
          Scopri i pacchetti
        </a>
      </div>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-5 pt-24 pb-20 overflow-hidden"
      style={{ background: "linear-gradient(170deg,#06080f 0%,#0a0e1a 60%,#060a14 100%)" }}
    >
      {/* background grid */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "linear-gradient(rgba(37,99,235,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.15) 1px,transparent 1px)",
        backgroundSize: "64px 64px",
      }} />
      {/* glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle,#2563eb 0%,transparent 70%)" }} />

      <div className="relative max-w-4xl mx-auto text-center z-10">
        <Reveal delay={0}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-widest uppercase mb-6"
            style={{ background: "rgba(37,99,235,0.08)" }}>
            Formazione pratica. Metodo reale.
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif", letterSpacing: "-0.02em" }}>
            Impara il trading<br />
            <span style={{ background: "linear-gradient(135deg,#60a5fa,#2563eb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              con metodo
            </span>
            , non con promesse.
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Workbook PDF, checklist, esercizi e template pratici per costruire disciplina,
            gestione del rischio e un approccio più consapevole al trading.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <a href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white text-base transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
              style={{ background: "linear-gradient(135deg,#2563eb,#1d4ed8)" }}>
              Scopri i pacchetti
            </a>
            <a href="#trades"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-slate-300 text-base border border-white/15 hover:border-white/30 transition-all duration-200 hover:text-white"
              style={{ background: "rgba(255,255,255,0.03)" }}>
              Guarda esempi reali
            </a>
          </div>
        </Reveal>

        {/* Trust badges */}
        <Reveal delay={0.4}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { icon: "📚", label: "Materiale educativo" },
              { icon: "🛡️", label: "Focus gestione rischio" },
              { icon: "🌱", label: "Adatto ai principianti" },
              { icon: "✋", label: "Nessuna promessa di guadagno" },
            ].map((b) => (
              <div key={b.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm text-slate-400 border border-white/10"
                style={{ background: "rgba(255,255,255,0.03)" }}>
                <span>{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Product mockup placeholder */}
        <Reveal delay={0.5}>
          <div className="mt-16 flex flex-col sm:flex-row items-end justify-center gap-4">
            {["Basic", "Pro", "Premium"].map((p, i) => {
              const colors = {
                Basic: { border: "#16a34a40", glow: "#16a34a20", label: "#16a34a", accent: "#4ade80" },
                Pro: { border: "#2563eb60", glow: "#2563eb30", label: "#2563eb", accent: "#60a5fa" },
                Premium: { border: "#d9770640", glow: "#d9770620", label: "#d97706", accent: "#fbbf24" },
              }[p];
              const heights = ["h-40", "h-52", "h-44"];
              return (
                <div key={p}
                  className={`relative w-32 sm:w-36 ${heights[i]} rounded-2xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:-translate-y-1`}
                  style={{ borderColor: colors.border, background: `linear-gradient(160deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))`, boxShadow: `0 0 30px ${colors.glow}` }}>
                  <span className="text-3xl">📘</span>
                  <span className="text-xs font-bold" style={{ color: colors.accent }}>{p}</span>
                  <span className="text-slate-500 text-xs">Workbook PDF</span>
                  {i === 1 && <span className="absolute -top-3 px-3 py-0.5 rounded-full text-xs font-bold text-white" style={{ background: "#2563eb" }}>Più scelto</span>}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── PROBLEM ──────────────────────────────────────────────────────────────────
function Problem() {
  const mistakes = [
    { icon: "🎲", title: "Entrate casuali", desc: "Operazioni aperte senza criterio chiaro né analisi strutturata." },
    { icon: "⚠️", title: "Rischio troppo alto", desc: "Position sizing non calibrato, esposizione eccessiva sul capitale." },
    { icon: "📡", title: "Segnali copiati", desc: "Copiare senza capire il perché porta a risultati inconsistenti." },
    { icon: "😤", title: "Emozioni fuori controllo", desc: "Paura e avidità guidano le decisioni invece della strategia." },
    { icon: "🔄", title: "Revenge trading", desc: "Recuperare subito una perdita porta a errori composti." },
    { icon: "📭", title: "Nessun piano operativo", desc: "Operare senza un sistema definito rende impossibile migliorare." },
  ];

  return (
    <section className="py-24 px-5" style={{ background: "#06080f" }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold tracking-widest uppercase text-red-400 mb-4 block">Il problema</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Il problema non è il trading.<br />
              <span className="text-red-400">È operare senza metodo.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mistakes.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.07}>
              <Glass className="p-6 h-full hover:border-red-500/20 transition-all duration-300">
                <div className="text-2xl mb-3">{m.icon}</div>
                <h3 className="font-bold text-white mb-2">{m.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{m.desc}</p>
              </Glass>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SOLUTION ─────────────────────────────────────────────────────────────────
function Solution() {
  const features = [
    { icon: "📋", label: "Workbook PDF strutturati" },
    { icon: "✅", label: "Checklist operative" },
    { icon: "🏋️", label: "Esercizi pratici guidati" },
    { icon: "📐", label: "Template pronti all'uso" },
    { icon: "📓", label: "Diario operativo" },
    { icon: "⚖️", label: "Risk management framework" },
  ];

  return (
    <section className="py-24 px-5" style={{ background: "linear-gradient(180deg,#06080f 0%,#080d1a 100%)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal>
              <span className="text-sm font-semibold tracking-widest uppercase text-blue-400 mb-4 block">La soluzione</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                Cos'è Trade Method Lab
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Trade Method Lab è un percorso pratico composto da workbook PDF, checklist, esercizi e template
                per aiutarti a costruire un metodo più <strong className="text-white">ordinato, realistico e disciplinato</strong>.
              </p>
              <p className="text-slate-500 text-base leading-relaxed">
                Non è un corso di segnali. Non è una community di hype. È materiale formativo progettato
                per chi vuole capire cosa fa, perché lo fa, e come migliorare con metodo.
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <Glass className="p-8">
                <div className="grid grid-cols-2 gap-4">
                  {features.map((f, i) => (
                    <div key={f.label} className="flex items-center gap-3">
                      <span className="text-xl">{f.icon}</span>
                      <span className="text-slate-300 text-sm font-medium">{f.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm"
                    style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.4)" }}>
                    📦
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">3 pacchetti disponibili</p>
                    <p className="text-slate-500 text-xs">Da €27 — senza abbonamento</p>
                  </div>
                </div>
              </Glass>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TRUST COMPARISON ─────────────────────────────────────────────────────────
function TrustDiff() {
  const fakeGuru = [
    "Guadagni garantiti",
    "Segnali da copiare senza capire",
    "Lifestyle irreale e ostentato",
    "Promesse aggressive",
    "Testimonianze non verificabili",
    "Nessun esempio di perdita",
  ];
  const tml = [
    "Formazione educativa pura",
    "Esempi reali con contesto",
    "Profitti E perdite mostrati",
    "Gestione del rischio al centro",
    "Checklist e template applicabili",
    "Disciplina operativa concreta",
  ];

  return (
    <section className="py-24 px-5" style={{ background: "#080d1a" }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Niente promesse fake.<br />Solo metodo, rischio e disciplina.
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          <Reveal delay={0.05}>
            <Glass className="p-8 border-red-500/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-sm">❌</div>
                <h3 className="font-bold text-red-400">Fake Guru</h3>
              </div>
              <ul className="space-y-3">
                {fakeGuru.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-500 text-sm">
                    <span className="text-red-500 mt-0.5">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>

          <Reveal delay={0.1}>
            <Glass className="p-8 border-blue-500/20" style={{ background: "rgba(37,99,235,0.06)" }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-sm">✦</div>
                <h3 className="font-bold text-blue-400">Trade Method Lab</h3>
              </div>
              <ul className="space-y-3">
                {tml.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-300 text-sm">
                    <span className="text-blue-400 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── REAL TRADES ──────────────────────────────────────────────────────────────
function RealTrades() {
  const screenshots = [
    { label: "Trade profittevole", type: "profit", color: "#16a34a" },
    { label: "Trade in perdita", type: "loss", color: "#dc2626" },
    { label: "Stop loss rispettato", type: "stop", color: "#2563eb" },
    { label: "Errore da studiare", type: "error", color: "#d97706" },
    { label: "Gestione rischio", type: "risk", color: "#7c3aed" },
    { label: "Analisi entrata", type: "entry", color: "#0891b2" },
    { label: "Analisi uscita", type: "exit", color: "#0891b2" },
    { label: "Diario operativo", type: "journal", color: "#475569" },
    { label: "Setup valido", type: "setup", color: "#16a34a" },
    { label: "Lezione appresa", type: "lesson", color: "#d97706" },
  ];

  return (
    <section id="trades" className="py-24 px-5" style={{ background: "linear-gradient(180deg,#080d1a 0%,#06080f 100%)" }}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-4">
            <span className="text-sm font-semibold tracking-widest uppercase text-green-400 mb-4 block">Trasparenza reale</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Trasparenza reale: profitti e perdite.
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Mostrare solo profitti non insegna nulla. Per questo il sito include una sezione dedicata
              anche a <strong className="text-white">trade in perdita, errori, stop loss e gestione del rischio</strong>.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Glass className="mt-6 mb-10 p-4 border-amber-500/20 mx-auto max-w-xl text-center" style={{ background: "rgba(217,119,6,0.06)" }}>
            <p className="text-amber-400 text-sm">
              ⚠️ I risultati mostrati sono esempi personali a scopo formativo e <strong>non garantiscono risultati futuri</strong>.
            </p>
          </Glass>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {screenshots.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.04}>
              <div
                className="rounded-xl border overflow-hidden cursor-pointer group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  borderColor: `${s.color}30`,
                  boxShadow: `0 0 20px ${s.color}10`,
                  aspectRatio: "4/3",
                  background: `linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))`,
                }}
              >
                {/* Screenshot placeholder */}
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-3 relative">
                  {/* Mock chart lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 75">
                    <polyline points="5,60 20,45 35,50 50,30 65,35 80,20 95,25" fill="none" stroke={s.color} strokeWidth="1.5" />
                    <polyline points="5,70 20,65 35,55 50,60 65,45 80,50 95,40" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
                  </svg>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{ background: `${s.color}20`, border: `1px solid ${s.color}40`, color: s.color }}
                  >
                    {s.type === "profit" ? "▲" : s.type === "loss" ? "▼" : s.type === "stop" ? "⊘" : s.type === "error" ? "!" : s.type === "risk" ? "⚖" : s.type === "entry" ? "→" : s.type === "exit" ? "←" : s.type === "journal" ? "📓" : s.type === "setup" ? "✦" : "💡"}
                  </div>
                  <p className="text-xs text-center font-medium text-slate-400 leading-tight z-10">{s.label}</p>
                  <span className="text-xs text-slate-600">[ Screenshot ]</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="text-center text-slate-600 text-sm mt-8">
            Sostituisci i placeholder con screenshot reali delle tue operazioni nel codice sorgente.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── PRICING ──────────────────────────────────────────────────────────────────
function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "27",
      color: { border: "#16a34a", glow: "#16a34a", text: "#4ade80", bg: "rgba(22,163,74,0.08)" },
      badge: null,
      desc: "Ideale per chi inizia",
      features: [
        "Workbook PDF Basic",
        "Checklist base",
        "Glossario trading",
        "Esercizi introduttivi",
      ],
      cta: "Acquista Basic",
      link: LINKS.basic,
    },
    {
      name: "Pro",
      price: "47",
      color: { border: "#2563eb", glow: "#2563eb", text: "#60a5fa", bg: "rgba(37,99,235,0.12)" },
      badge: "Più scelto",
      desc: "Il pacchetto completo",
      features: [
        "Workbook PDF completo",
        "Checklist complete",
        "Esercizi pratici",
        "Template analisi trade",
        "Piano di trading personale",
        "Risk management framework",
        "Diario operativo",
      ],
      cta: "Acquista Pro",
      link: LINKS.pro,
    },
    {
      name: "Premium",
      price: "97",
      color: { border: "#d97706", glow: "#d97706", text: "#fbbf24", bg: "rgba(217,119,6,0.08)" },
      badge: null,
      desc: "Il sistema completo",
      features: [
        "Tutto il pacchetto Pro",
        "Dashboard personale",
        "Routine del trader",
        "Piano di miglioramento 30 giorni",
        "Contenuti extra",
        "Sistema di revisione settimanale",
      ],
      cta: "Acquista Premium",
      link: LINKS.premium,
    },
  ];

  return (
    <section id="pricing" className="py-24 px-5" style={{ background: "#06080f" }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-sm font-semibold tracking-widest uppercase text-blue-400 mb-4 block">Pacchetti</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Scegli il tuo percorso
            </h2>
            <p className="text-slate-500 mt-3">Pagamento unico. Nessun abbonamento. PDF disponibili subito.</p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <div
                className="relative rounded-2xl border p-8 flex flex-col h-full transition-all duration-300 hover:-translate-y-1"
                style={{
                  borderColor: plan.name === "Pro" ? plan.color.border : `${plan.color.border}40`,
                  background: plan.name === "Pro"
                    ? "linear-gradient(160deg,rgba(37,99,235,0.12),rgba(37,99,235,0.04))"
                    : "rgba(255,255,255,0.03)",
                  boxShadow: plan.name === "Pro" ? `0 0 50px rgba(37,99,235,0.2)` : "none",
                }}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: plan.color.border }}>
                    {plan.badge}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-1" style={{ color: plan.color.text }}>{plan.name}</h3>
                  <p className="text-slate-500 text-sm mb-4">{plan.desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">€{plan.price}</span>
                    <span className="text-slate-500 text-sm">una tantum</span>
                  </div>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                      <span style={{ color: plan.color.text }} className="mt-0.5 shrink-0">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.link}
                  className="w-full py-3.5 rounded-xl font-bold text-center text-sm transition-all duration-200 hover:scale-105 block"
                  style={plan.name === "Pro"
                    ? { background: "linear-gradient(135deg,#2563eb,#1d4ed8)", color: "#fff" }
                    : { background: plan.color.bg, color: plan.color.text, border: `1px solid ${plan.color.border}40` }
                  }
                >
                  {plan.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="text-center text-slate-600 text-xs mt-8">
            🔒 Pagamento sicuro · PDF consegnati via email · Nessun abbonamento
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
function Testimonials() {
  const items = [
    { name: "Marco B.", initials: "MB", role: "Trader in formazione", text: "Mi ha aiutato a capire quanto conta la gestione del rischio. Pensavo di sapere già tutto, invece avevo grandi lacune di metodo.", plan: "Pro", color: "#2563eb" },
    { name: "Sara L.", initials: "SL", role: "Principiante", text: "Finalmente un materiale pratico, senza promesse irrealistiche. Le checklist sono uno strumento concreto, non marketing.", plan: "Basic", color: "#16a34a" },
    { name: "Davide R.", initials: "DR", role: "Trader attivo", text: "Le checklist mi hanno aiutato a essere molto più disciplinato. Ho ridotto gli errori emotivi in modo significativo.", plan: "Premium", color: "#d97706" },
  ];

  return (
    <section className="py-24 px-5" style={{ background: "#080d1a" }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-sm font-semibold tracking-widest uppercase text-slate-500 mb-4 block">Recensioni</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Chi ha già usato il materiale
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <Glass className="p-7 flex flex-col h-full">
                <div className="flex mb-4 gap-0.5">
                  {[...Array(5)].map((_, j) => <span key={j} className="text-amber-400 text-sm">★</span>)}
                </div>
                <blockquote className="text-slate-300 text-sm leading-relaxed flex-1 mb-6">
                  "{t.text}"
                </blockquote>
                <div className="flex items-center gap-3 border-t border-white/10 pt-5">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: `${t.color}30`, border: `1px solid ${t.color}50`, color: t.color }}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-slate-600 text-xs">{t.role} · {t.plan}</p>
                  </div>
                </div>
              </Glass>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="text-center text-slate-700 text-xs mt-6">Testimonianze placeholder — sostituire con recensioni reali verificate.</p>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FOR / NOT FOR ────────────────────────────────────────────────────────────
function ForNotFor() {
  const forItems = [
    "Principianti che vogliono un punto di partenza solido",
    "Chi vuole costruire un metodo operativo concreto",
    "Chi cerca checklist pratiche da applicare subito",
    "Chi vuole migliorare la propria disciplina operativa",
    "Chi vuole capire la gestione del rischio sul serio",
    "Chi vuole studiare esempi reali, profitti e perdite",
  ];
  const notForItems = [
    "Chi cerca guadagni garantiti o sicuri",
    "Chi vuole segnali da copiare senza capire",
    "Chi vuole diventare ricco velocemente",
    "Chi non è disposto a studiare e applicare",
    "Chi ignora o sottovaluta il rischio",
  ];

  return (
    <section className="py-24 px-5" style={{ background: "#06080f" }}>
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              A chi è rivolto
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          <Reveal delay={0.05}>
            <Glass className="p-8 border-green-500/20">
              <h3 className="text-green-400 font-bold text-lg mb-6 flex items-center gap-2">
                <span>✓</span> È adatto a te se…
              </h3>
              <ul className="space-y-3">
                {forItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-300 text-sm">
                    <span className="text-green-400 shrink-0 mt-0.5">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>

          <Reveal delay={0.1}>
            <Glass className="p-8 border-slate-700/50">
              <h3 className="text-slate-400 font-bold text-lg mb-6 flex items-center gap-2">
                <span>✕</span> Non è adatto a te se…
              </h3>
              <ul className="space-y-3">
                {notForItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-500 text-sm">
                    <span className="text-slate-600 shrink-0 mt-0.5">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const faqs = [
    {
      q: "È adatto ai principianti?",
      a: "Sì. Il pacchetto Basic è pensato specificamente per chi inizia. Il materiale parte dalle basi e introduce i concetti in modo graduale e strutturato."
    },
    {
      q: "Promette guadagni?",
      a: "No. Trade Method Lab è esclusivamente materiale formativo. Non promettiamo rendimenti, performance o risultati economici di alcun tipo."
    },
    {
      q: "È consulenza finanziaria?",
      a: "No. I contenuti hanno scopo esclusivamente educativo e informativo. Non rappresentano consulenza finanziaria né raccomandazione personalizzata all'investimento."
    },
    {
      q: "Ricevo subito i PDF?",
      a: "Sì. Dopo l'acquisto riceverai un'email con il link per scaricare il materiale. La consegna è immediata."
    },
    {
      q: "Ci sono esempi reali?",
      a: "Sì. Il materiale include esempi di operazioni reali con contesto, analisi e spiegazione didattica."
    },
    {
      q: "Mostri anche trade in perdita?",
      a: "Sì, deliberatamente. Mostrare solo profitti non insegna nulla. Il materiale include esempi di perdite, errori e stop loss rispettati, con la relativa lezione da trarre."
    },
    {
      q: "Posso acquistare un solo pacchetto?",
      a: "Certo. Ogni pacchetto è indipendente. Puoi scegliere quello più adatto al tuo livello senza acquistare gli altri."
    },
  ];

  const [open, setOpen] = useState(null);

  return (
    <section className="py-24 px-5" style={{ background: "#080d1a" }}>
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-sm font-semibold tracking-widest uppercase text-slate-500 mb-4 block">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Domande frequenti
            </h2>
          </div>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 0.04}>
              <Glass
                className="overflow-hidden cursor-pointer"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className="px-6 py-5 flex items-center justify-between gap-4">
                  <span className="font-semibold text-white text-sm sm:text-base">{faq.q}</span>
                  <span
                    className="text-slate-400 text-lg shrink-0 transition-transform duration-300"
                    style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}
                  >
                    +
                  </span>
                </div>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: open === i ? "200px" : "0px" }}
                >
                  <p className="px-6 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/10 pt-4">
                    {faq.a}
                  </p>
                </div>
              </Glass>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FINAL CTA ────────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section className="py-28 px-5 relative overflow-hidden" style={{ background: "linear-gradient(170deg,#06080f,#0a0e1a)" }}>
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "linear-gradient(rgba(37,99,235,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,0.15) 1px,transparent 1px)",
        backgroundSize: "64px 64px",
      }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle,#2563eb 0%,transparent 70%)" }} />

      <div className="relative max-w-3xl mx-auto text-center z-10">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Inizia a costruire il tuo metodo operativo.
          </h2>
          <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">
            Studia, applica, analizza e migliora il tuo approccio al trading con materiali pratici e realistici.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={LINKS.basic}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm border transition-all duration-200 hover:scale-105"
              style={{ borderColor: "#16a34a50", color: "#4ade80", background: "rgba(22,163,74,0.08)" }}>
              Acquista Basic — €27
            </a>
            <a href={LINKS.pro}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white text-base transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
              style={{ background: "linear-gradient(135deg,#2563eb,#1d4ed8)" }}>
              Acquista Pro — €47
            </a>
            <a href={LINKS.premium}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm border transition-all duration-200 hover:scale-105"
              style={{ borderColor: "#d9770650", color: "#fbbf24", background: "rgba(217,119,6,0.08)" }}>
              Acquista Premium — €97
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="px-5 py-12" style={{ background: "#04060c", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-8 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg,#2563eb,#1d4ed8)" }}>TM</div>
              <span className="font-bold text-white" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>Trade Method Lab</span>
            </div>
            <p className="text-slate-600 text-sm">Formazione pratica. Metodo reale.</p>
          </div>
          <div className="flex gap-8 text-sm">
            <div>
              <p className="text-slate-500 font-semibold mb-3">Pacchetti</p>
              <div className="flex flex-col gap-2">
                <a href={LINKS.basic} className="text-slate-600 hover:text-white transition-colors">Basic</a>
                <a href={LINKS.pro} className="text-slate-600 hover:text-white transition-colors">Pro</a>
                <a href={LINKS.premium} className="text-slate-600 hover:text-white transition-colors">Premium</a>
              </div>
            </div>
            <div>
              <p className="text-slate-500 font-semibold mb-3">Legale</p>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-slate-600 hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="text-slate-600 hover:text-white transition-colors">Termini di servizio</a>
                <a href="#" className="text-slate-600 hover:text-white transition-colors">Contatti</a>
              </div>
            </div>
          </div>
        </div>

        {/* DISCLAIMER */}
        <div className="rounded-xl border border-amber-500/20 p-6" style={{ background: "rgba(217,119,6,0.05)" }}>
          <p className="text-amber-600 text-xs font-bold mb-2 uppercase tracking-wider">⚠️ Disclaimer</p>
          <p className="text-slate-500 text-xs leading-relaxed">
            Il trading comporta rischi e può causare perdite di capitale. Tutti i contenuti presenti in questo sito sono solo a scopo formativo e informativo.
            Non rappresentano consulenza finanziaria, raccomandazione personalizzata o invito all'investimento. I risultati mostrati sono personali e{" "}
            <strong className="text-slate-400">non garantiscono risultati futuri</strong>.
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-700 text-xs">© 2025 Trade Method Lab. Tutti i diritti riservati.</p>
          <p className="text-slate-700 text-xs">Materiale ad uso esclusivamente educativo</p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function TradeMethodLab() {
  // Load DM Serif Display from Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", background: "#06080f", minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <Problem />
      <Solution />
      <TrustDiff />
      <RealTrades />
      <Pricing />
      <Testimonials />
      <ForNotFor />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
