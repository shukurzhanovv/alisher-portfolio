import { ArrowRight, ChevronLeft, ChevronRight, Palette } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AVATARS } from "../data";

interface HeroProps {
  currentTheme: {
    name: string;
    background: string;
    primary: string; // secondary-accent style
    tertiary: string; // tertiary-accent style
  };
  avatarIndex: number;
  onPrevAvatar: () => void;
  onNextAvatar: () => void;
  onThemeCycle: () => void;
  openContact: () => void;
}

export default function Hero({
  currentTheme,
  avatarIndex,
  onPrevAvatar,
  onNextAvatar,
  onThemeCycle,
  openContact,
}: HeroProps) {
  const activeAvatar = AVATARS[avatarIndex];

  const handleScrollToProjects = () => {
    const element = document.getElementById("projects-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="intro"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12 lg:flex-row items-center justify-between"
    >
      {/* Decorative cyber light leak backgrounds to create high-end premium depth */}
      <div
        className="absolute top-20 right-1/4 w-[300px] h-[300px] rounded-full filter blur-[120px] opacity-10 pointer-events-none transition-colors duration-500"
        style={{ backgroundColor: currentTheme.primary }}
      />
      <div
        className="absolute bottom-10 left-1/4 w-[250px] h-[250px] rounded-full filter blur-[100px] opacity-10 pointer-events-none transition-colors duration-500"
        style={{ backgroundColor: currentTheme.tertiary }}
      />

      {/* Profile Card column (First on mobile stack, Right-side on desktop) */}
      <div
        id="profile-visual-container"
        className="w-full max-w-[340px] md:max-w-[400px] lg:order-last flex-shrink-0"
      >
        <div id="stitch-card-wrapper" className="relative group">
          {/* Card outer container glow matching secondary-tertiary design systems */}
          <div
            className="absolute inset-0 rounded-[28px] opacity-30 group-hover:opacity-40 transition-opacity blur-2xl duration-500"
            style={{
              background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.tertiary})`,
            }}
          />

          {/* Main frame */}
          <div
            id="profile-display-card"
            className="relative overflow-hidden rounded-[24px] bg-surface-container-low border border-white/[0.08] p-4 transition-all duration-300"
          >
            {/* Interactive Image slide show with frame */}
            <div className="relative aspect-square rounded-[18px] overflow-hidden bg-surface-bg-dim">
              <AnimatePresence mode="wait">
                <motion.img
                  key={avatarIndex}
                  src={activeAvatar.url}
                  alt={activeAvatar.caption}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out grayscale group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {/* Top-Right Slider Control Buttons `< >` */}
              <div
                id="avatar-slider-controls"
                className="absolute top-3 right-3 flex items-center bg-surface-container-lowest/80 backdrop-blur-md rounded-full border border-white/10 p-1 z-10"
              >
                <button
                  onClick={onPrevAvatar}
                  title="Oldingi rasm"
                  className="p-1.5 rounded-full hover:bg-white/10 text-white cursor-pointer active:scale-90 transition-all"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={onNextAvatar}
                  title="Keyingi rasm"
                  className="p-1.5 rounded-full hover:bg-white/10 text-white cursor-pointer active:scale-90 transition-all border-l border-white/5"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Bottom-left interactive decoration overlay */}
              <button
                id="accent-palette-trigger"
                onClick={onThemeCycle}
                title="Mavzu ranglarini almashtirish"
                className="absolute bottom-3 left-3 p-2.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-md border border-white/10 text-white cursor-pointer hover:bg-white/20 active:scale-95 transition-all z-10 group/palette"
              >
                <Palette
                  size={16}
                  className="transition-transform group-hover/palette:rotate-45"
                  style={{ color: currentTheme.tertiary }}
                />
              </button>
            </div>

            {/* Sub-label caption information */}
            <div className="mt-4 flex items-center justify-between px-1">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-on-surface-variant uppercase">
                  Portret Holati
                </span>
                <span className="block text-xs font-semibold text-white">
                  {activeAvatar.caption}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono tracking-widest text-on-surface-variant uppercase">
                  Kategoriya
                </span>
                <span
                  className="block text-xs font-bold font-display"
                  style={{ color: currentTheme.tertiary }}
                >
                  {activeAvatar.role}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Typography Context column */}
      <div id="hero-typography-block" className="w-full flex-1 flex flex-col items-start gap-6 lg:max-w-2xl">
        {/* Chip "XUSH KELIBSIZ" */}
        <div
          id="hero-badge"
          className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-surface-container-high/60 border border-white/[0.08] text-[11px] font-mono font-bold tracking-widest text-[#bec6e0] uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: currentTheme.tertiary }} />
          Xush kelibsiz
        </div>

        {/* Heading name */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-[1.12]">
          Salom, men <br />
          <span
            className="bg-clip-text text-transparent transition-all duration-500 filter drop-shadow-sm"
            style={{
              backgroundImage: `linear-gradient(135deg, ${currentTheme.primary} 15%, ${currentTheme.tertiary})`,
            }}
          >
            Azamatman
          </span>
        </h1>

        {/* Custom description paragraph */}
        <p className="text-base sm:text-lg text-on-surface hover:text-white transition-colors duration-200 leading-relaxed max-w-xl">
          Full-stack Developer & UI/UX Designer. Men raqamli mahsulotlarni nafaqat kodlayman,
          balki ularga jon bag'ishlayman.
        </p>

        {/* Interactive Button Group */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-2">
          {/* See projects */}
          <button
            id="see-projects-btn"
            onClick={handleScrollToProjects}
            className="px-6 py-3.5 rounded-lg text-white font-sans font-semibold text-sm flex items-center justify-center gap-2 group cursor-pointer transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-black/30"
            style={{
              background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.tertiary})`,
            }}
          >
            Loyihalarimni ko'rish
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Contact ghost */}
          <button
            id="hero-contact-btn"
            onClick={openContact}
            className="px-6 py-3.5 rounded-lg border border-white/20 text-white bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/40 font-sans font-semibold text-sm flex items-center justify-center cursor-pointer transition-all active:scale-95"
          >
            Bog'lanish
          </button>
        </div>
      </div>
    </section>
  );
}
