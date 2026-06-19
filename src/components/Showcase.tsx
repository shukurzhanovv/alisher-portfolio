import { useState, useRef, useEffect, MouseEvent } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { Sliders, Gauge, Eye, Code, X, Check, Laptop, Smartphone, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ShowcaseProps {
  currentTheme: {
    primary: string;
    tertiary: string;
  };
}

export default function Showcase({ currentTheme }: ShowcaseProps) {
  // Speed Sandbox States
  const [imageSize, setImageSize] = useState(70); // % compression
  const [minifyMin, setMinifyMin] = useState(50); // % minified
  const [cachingEnabled, setCachingEnabled] = useState(false);
  const [lighthouseVal, setLighthouseVal] = useState(82);

  // Filter Projects State
  const [activeFilter, setActiveFilter] = useState<"all" | "web" | "ui" | "backend">("all");
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);

  // Circuit Sparkle Coordinates State for Card 1
  const [circuitClick, setCircuitClick] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    // Dynamically calculate score
    let base = 70;
    // Compressing image gives up to 15 points
    base += Math.round((imageSize / 100) * 12);
    // Minifying JS gives up to 13 points
    base += Math.round((minifyMin / 100) * 10);
    // Caching adds 8 points
    if (cachingEnabled) base += 8;

    if (base > 100) base = 100;
    setLighthouseVal(base);
  }, [imageSize, minifyMin, cachingEnabled]);

  const handleCircuitCardClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const item = { x, y, id: Date.now() };
    setCircuitClick((prev) => [...prev, item]);
    // Autoclean
    setTimeout(() => {
      setCircuitClick((prev) => prev.filter((p) => p.id !== item.id));
    }, 1200);
  };

  const filteredProjects = PROJECTS.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  );

  return (
    <section id="showcase-section" className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12 relative">
      {/* Structural layout: Two key cards side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-24">
        
        {/* Card 1: Interaktiv UI */}
        <div
          id="interactive-ui-card"
          onClick={handleCircuitCardClick}
          className="relative rounded-3xl bg-surface-container-low border border-white/[0.04] p-8 flex flex-col justify-between overflow-hidden cursor-pointer group active:scale-[0.99] transition-transform duration-300"
        >
          {/* Neon leak indicator inside card */}
          <div
            className="absolute -top-12 -right-12 w-48 h-48 rounded-full filter blur-3xl opacity-[0.06] transition-all duration-500 group-hover:scale-125"
            style={{ backgroundColor: currentTheme.primary }}
          />

          <div className="space-y-3 max-w-md z-10 select-none">
            <h3 className="text-xl font-display font-bold text-white uppercase">Interaktiv UI</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Foydalanuvchini jalb qiluvchi silliq animatsiyalar va interaktiv komponentlar yaratish.
            </p>
            <span className="inline-block text-[10px] text-on-surface-variant/70 font-mono bg-white/[0.03] px-2 py-0.5 rounded-md border border-white/5">
              Karta sirtini bosib ko'ring
            </span>
          </div>

          {/* Interactive Circuit Canvas Visualizer */}
          <div className="relative mt-12 h-44 rounded-2xl border border-white/[0.04] bg-surface-container-lowest/50 overflow-hidden">
            {/* Draw electronic trace pathways using geometric custom border layouts */}
            <div className="absolute inset-0 opacity-[0.25] pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <path d="M 0 40 L 120 40 L 160 80 L 320 80 L 360 120 L 500 120" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
                <path d="M 50 140 L 180 140 L 220 100 L 400 100 L 430 70 L 500 70" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
                <path d="M 100 10 L 220 10 L 260 50 L 340 50 L 380 90 L 500 90" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
              </svg>
            </div>

            {/* Tap effect particles list */}
            {circuitClick.map((point) => (
              <div
                key={point.id}
                className="absolute pointer-events-none"
                style={{ top: point.y, left: point.x }}
              >
                {/* Rippler circles */}
                <span
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border opacity-75 animate-ping"
                  style={{ borderColor: currentTheme.tertiary }}
                />
                <span className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full shadow-lg" style={{ backgroundColor: currentTheme.tertiary }} />
              </div>
            ))}

            {/* Moving electron scanner animation */}
            <div
              className="absolute left-0 top-[39px] w-2 h-2 rounded-full shadow-[0_0_10px_#4cd7f6] animate-pulse"
              style={{
                backgroundColor: currentTheme.tertiary,
                animation: "circuit-run 4s infinite linear",
              }}
            />
          </div>
        </div>

        {/* Card 2: Tezkorlik */}
        <div id="performance-sandbox-card" className="relative rounded-3xl bg-surface-container-low border border-white/[0.04] p-8 flex flex-col justify-between overflow-hidden">
          <div className="space-y-3 z-10">
            <h3 className="text-xl font-display font-bold text-white uppercase">Tezkorlik</h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Lighthouse 100 balli optimallash va yuqori unumdorlik paneli.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mt-8">
            {/* Realtime Speed gauge Visualizer */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-32 h-32 flex items-center justify-center">
                
                {/* Semicircle circular progress bar layout */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="64" cy="64" r="54" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="10" />
                  <circle
                    cx="64"
                    cy="64"
                    r="54"
                    fill="none"
                    stroke={lighthouseVal >= 90 ? "#10b981" : currentTheme.tertiary}
                    strokeWidth="10"
                    strokeDasharray={2 * Math.PI * 54}
                    strokeDashoffset={(2 * Math.PI * 54) * (1 - lighthouseVal / 100)}
                    className="transition-all duration-500 ease-out"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Score textual report */}
                <div className="text-center z-10">
                  <span className="block text-3xl font-display font-black text-white">{lighthouseVal}</span>
                  <span className="text-[10px] font-mono uppercase text-on-surface-variant font-bold tracking-widest">
                    Lighthouse
                  </span>
                </div>
              </div>
              <div className="mt-2 text-[11px] font-mono font-bold uppercase transition-colors" style={{ color: lighthouseVal >= 90 ? "#10b981" : currentTheme.tertiary }}>
                {lighthouseVal === 100 ? "OPTIMALLASH 100%!" : "Yaxshilash mumkin"}
              </div>
            </div>

            {/* Performance tuning Sliders */}
            <div className="md:col-span-7 space-y-4">
              {/* slider 1 */}
              <div>
                <div className="flex justify-between text-xs text-on-surface-variant mb-1 font-mono">
                  <span>Rasm siqish:</span>
                  <span className="text-white font-bold">{imageSize}%</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={imageSize}
                  onChange={(e) => setImageSize(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-1 bg-white/[0.05] rounded-full"
                />
              </div>

              {/* slider 2 */}
              <div>
                <div className="flex justify-between text-xs text-on-surface-variant mb-1 font-mono">
                  <span>JS/CSS Minifikatsiya:</span>
                  <span className="text-white font-bold">{minifyMin}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={minifyMin}
                  onChange={(e) => setMinifyMin(Number(e.target.value))}
                  className="w-full accent-indigo-400 cursor-pointer h-1 bg-white/[0.05] rounded-full"
                />
              </div>

              {/* Toggle caching */}
              <div className="flex items-center justify-between pt-1 border-t border-white/[0.04]">
                <span className="text-xs font-mono text-on-surface-variant">Veb-Keshni yoqish:</span>
                <button
                  onClick={() => setCachingEnabled(!cachingEnabled)}
                  className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    cachingEnabled ? "bg-emerald-500" : "bg-neutral-800"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      cachingEnabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Gallery Section represents the "Loyihalarimni ko'rish" target */}
      <div id="projects-section" className="border-t border-white/[0.05] pt-20">
        
        {/* Gallery Title Details */}
        <div id="projects-header-block" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="text-xs font-mono tracking-widest text-[#bec6e0] uppercase block">
              Mening Portfelim
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase">
              LOVIHALARIM
            </h2>
          </div>

          {/* Nav Filter tabs list */}
          <div id="projects-filter-box" className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-surface-container border border-white/[0.05]">
            {[
              { id: "all", label: "Hammasi" },
              { id: "web", label: "Web Ilovalar" },
              { id: "ui", label: "UI/UX Dizayn" },
              { id: "backend", label: "Server-side" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-all ${
                  activeFilter === tab.id
                    ? "bg-white/[0.08] text-white"
                    : "text-on-surface-variant hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid map layout */}
        <div id="projects-list-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProj(project)}
                className="group relative bg-surface-container-low border border-white/[0.04] hover:border-white/[0.12] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 flex flex-col h-full shadow-md hover:shadow-2xl hover:shadow-black/25"
              >
                {/* Image card banner */}
                <div className="relative aspect-video overflow-hidden bg-black/40">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent opacity-60" />
                  
                  {/* Performance overlay indicator tag */}
                  <div className="absolute top-3 right-3 py-1 px-2.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-md border border-white/10 flex items-center gap-1">
                    <Gauge size={11} className="text-emerald-400" />
                    <span className="text-[10px] font-mono font-bold text-white">Perf: {project.lighthouseScore}</span>
                  </div>
                </div>

                {/* Info Text wrapper */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-base text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Badges/Category and view tag */}
                  <div className="flex items-center justify-between text-xs pt-4 border-t border-white/[0.05]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 2).map((tg) => (
                        <span key={tg} className="text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.04]">
                          {tg}
                        </span>
                      ))}
                    </div>
                    <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-bold group-hover:text-white transition-colors">
                      Tanishing
                      <Eye size={12} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Details Modal dialog */}
      <AnimatePresence>
        {selectedProj && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProj(null)}
              className="fixed inset-0 bg-black z-100 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="fixed inset-x-4 bottom-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 max-w-2xl mx-auto bg-surface-container border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-110"
            >
              {/* Image banner details */}
              <div className="relative aspect-video bg-black/40">
                <img
                  src={selectedProj.image}
                  alt={selectedProj.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Close Button overlay */}
                <button
                  onClick={() => setSelectedProj(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 text-white cursor-pointer active:scale-95 transition-all"
                >
                  <X size={16} />
                </button>

                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 px-2 py-0.5 rounded-full bg-cyan-950/55 border border-cyan-800/40">
                    {selectedProj.category === "web" ? "Web Ilova" : selectedProj.category === "ui" ? "UI/UX Dizayn" : "Server xizmati"}
                  </span>
                </div>
              </div>

              {/* Text content details */}
              <div className="p-6 md:p-8 space-y-6">
                <div className="space-y-2">
                  <h3 className="font-display font-black text-xl md:text-2xl text-white">
                    {selectedProj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface leading-relaxed">
                    {selectedProj.description}
                  </p>
                </div>

                {/* Features listing checklists */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#bec6e0] uppercase block">
                    Texnik Imkoniyatlar
                  </span>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-on-surface-variant">
                    {selectedProj.features.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech tags and metrics */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/[0.08]">
                  <div className="flex flex-wrap gap-2">
                    {selectedProj.tags.map((tg) => (
                      <span key={tg} className="text-[10px] font-mono font-semibold text-white px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
                        {tg}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right font-mono">
                      <span className="text-[9px] text-on-surface-variant block">Lighthouse:</span>
                      <span className="text-xs font-bold text-white">{selectedProj.lighthouseScore}% Tezlik</span>
                    </div>
                    <button
                      onClick={() => alert(`Loyiha kodi va ishchi namunalari faqat ruxsat berilgan portfellar uchun ochiq. (Stitch xavfsizlik filtri)`)}
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-dark hover:bg-neutral-200 cursor-pointer transition-all active:scale-95"
                    >
                      <Code size={12} />
                      Kodni ko'rish
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
