import { useState } from "react";
import { SKILLS } from "../data";
import { Shield, Sparkles, Check, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TechnologiesProps {
  currentTheme: {
    primary: string;
    tertiary: string;
  };
}

// Map specialized SVGs or characters for Stitch-exact replica icons
function renderTechIcon(name: string, color: string) {
  switch (name) {
    case "React.js":
      return (
        <span className="font-mono text-2xl font-black text-neon-cyan select-none" style={{ color }}>
          {`{ }`}
        </span>
      );
    case "Tailwind CSS":
      return (
        <span className="font-mono font-extrabold text-xs tracking-wider text-neon-purple uppercase select-none" style={{ color }}>
          css
        </span>
      );
    case "Node.js":
      return (
        <span className="font-mono font-black text-xl text-neutral-200 select-none">
          JS
        </span>
      );
    case "PostgreSQL":
      return (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ color }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      );
    case "Figma":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} style={{ color }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      );
    case "TypeScript":
      return (
        <span className="font-mono font-black text-sm text-[#bec6e0] select-none" style={{ color }}>
          {`>_`}
        </span>
      );
    default:
      return <span>★</span>;
  }
}

export default function Technologies({ currentTheme }: TechnologiesProps) {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  return (
    <section id="skills-section" className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12 relative">
      <div
        className="absolute top-10 right-0 w-[320px] h-[320px] rounded-full filter blur-[130px] opacity-10 pointer-events-none"
        style={{ backgroundColor: currentTheme.primary }}
      />

      {/* Description header */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white uppercase">
          TEXNOLOGIK QUVVATIM
        </h2>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Loyiha maqsadlariga erishish uchun foydalanadigan asosiy qurollarim va ko'nikmalarim.
        </p>
      </div>

      {/* Technology Grid matches Stitch preview perfectly */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {SKILLS.map((tech) => {
          const isSelected = selectedTech === tech.name;
          const targetColor = tech.name === "TypeScript" || tech.name === "Node.js"
            ? currentTheme.primary
            : currentTheme.tertiary;

          return (
            <div key={tech.name} className="relative">
              {/* Card wrapper */}
              <button
                onClick={() => setSelectedTech(isSelected ? null : tech.name)}
                className={`w-full text-center p-8 rounded-2xl bg-surface-container-low border hover:border-white/[0.12] transition-all duration-300 relative overflow-hidden group cursor-pointer flex flex-col items-center justify-center gap-4 ${
                  isSelected
                    ? "border-white/20 bg-surface-container shadow-lg shadow-black/20"
                    : "border-white/[0.04]"
                }`}
              >
                {/* Micro hover glow layer */}
                <div
                  className="absolute -inset-2 opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${targetColor}, transparent 70%)`
                  }}
                />

                {/* Display Icon box */}
                <div className="w-14 h-14 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center transition-all group-hover:scale-110">
                  {renderTechIcon(tech.name, targetColor)}
                </div>

                {/* Title */}
                <div>
                  <span className="block text-sm font-semibold tracking-wider text-on-surface-variant uppercase group-hover:text-white transition-colors">
                    {tech.name === "Tailwind CSS" ? "Tailwind" : tech.name}
                  </span>
                </div>

                {/* Indicator arrow */}
                <div className="text-on-surface-variant/40 group-hover:text-on-surface-variant group-hover:translate-y-0.5 transition-all text-xs flex items-center gap-1 font-mono">
                  <span>Profil</span>
                  <ChevronDown size={12} className={`transition-transform duration-300 ${isSelected ? "rotate-180" : ""}`} />
                </div>
              </button>

              {/* Seamless Dynamic Popover Details Panel details */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-3 w-80 max-w-[calc(100vw-2rem)] bg-surface-container-high/95 backdrop-blur-md rounded-2xl border border-white/10 p-5 shadow-2xl z-20"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Shield size={14} style={{ color: targetColor }} />
                      <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                        Kompententsiya Bahosi
                      </span>
                    </div>

                    {/* Progress details */}
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs text-on-surface-variant mb-1 font-mono">
                          <span>Salohiyat darajasi:</span>
                          <span className="font-bold text-white">{tech.level}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/[0.04] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${tech.level}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: targetColor }}
                          />
                        </div>
                      </div>

                      <p className="text-[11px] text-on-surface leading-relaxed border-t border-white/[0.05] pt-2">
                        {tech.description}
                      </p>

                      <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-on-surface-variant pt-2 border-t border-white/[0.05]">
                        <div>
                          <span>Tajriba:</span>
                          <span className="block font-bold text-white text-xs">{tech.experienceYears} yillar</span>
                        </div>
                        <div>
                          <span>Loyihalar:</span>
                          <span className="block font-bold text-white text-xs">{tech.projectsCount} ta</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
