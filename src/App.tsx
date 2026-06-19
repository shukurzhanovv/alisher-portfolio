import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Showcase from "./components/Showcase";
import ContactModal from "./components/ContactModal";
import { Code, Share2, Globe, Heart } from "lucide-react";

const THEMES = [
  {
    name: "Obsidian Neon",
    background: "#101415",
    primary: "#8b5cf6", // Neon Violet
    tertiary: "#06b6d4", // Electric Cyan
  },
  {
    name: "Midnight Space",
    background: "#0f172a",
    primary: "#f43f5e", // Rose
    tertiary: "#10b981", // Emerald Green
  },
  {
    name: "Crimson Eclipse",
    background: "#09090b",
    primary: "#ef4444", // Crimson Red
    tertiary: "#f59e0b", // Amber Gold
  }
];

export default function App() {
  const [themeIdx, setThemeIdx] = useState(0);
  const [avatarIdx, setAvatarIdx] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Retrieve current active themes
  const activeTheme = THEMES[themeIdx];

  const handleNextTheme = () => {
    setThemeIdx((prev) => (prev + 1) % THEMES.length);
  };

  const handlePrevAvatar = () => {
    setAvatarIdx((prev) => (prev === 0 ? 2 : prev - 1));
  };

  const handleNextAvatar = () => {
    setAvatarIdx((prev) => (prev + 1) % 3);
  };

  const handleShareClick = () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: 'Azamat - Full-stack Developer & UI/UX Designer',
        text: 'Azamatning professional portfolioisini tomosha qiling.',
        url: shareUrl,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("Havola clipboard nushalandi! Do'stlaringizga yuborishingiz mumkin.");
    }
  };

  return (
    <div
      className="min-h-screen text-on-surface flex flex-col justify-between transition-colors duration-500 ease-out font-sans"
      style={{
        backgroundColor: activeTheme.background,
        backgroundImage: `radial-gradient(circle at top right, ${activeTheme.primary}10, transparent 400px)`
      }}
    >
      {/* Navbar overlay */}
      <Navbar
        currentTheme={activeTheme}
        onThemeCycle={handleNextTheme}
        openContact={() => setIsContactOpen(true)}
      />

      {/* Main Single Page Layout Content */}
      <main className="flex-grow">
        {/* HERO Section */}
        <Hero
          currentTheme={activeTheme}
          avatarIndex={avatarIdx}
          onPrevAvatar={handlePrevAvatar}
          onNextAvatar={handleNextAvatar}
          onThemeCycle={handleNextTheme}
          openContact={() => setIsContactOpen(true)}
        />

        {/* ABOUT ME Section */}
        <About currentTheme={activeTheme} />

        {/* TECHNICAL POWER (6 card grids) */}
        <Technologies currentTheme={activeTheme} />

        {/* INTERACTIVE UI & PERFORMANCE SANDBOX & FILTERABLE GALLERY */}
        <Showcase currentTheme={activeTheme} />
      </main>

      {/* Contact modal trigger overlayer */}
      <ContactModal
        currentTheme={activeTheme}
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* FOOTER Section matches Stitch design file with flawless precision */}
      <footer className="border-t border-white/[0.05] bg-surface-container-lowest/30 py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Title and copyright */}
          <div className="space-y-2 text-center md:text-left">
            <span className="text-sm font-display font-black tracking-widest text-white uppercase block">
              PORTFOLIO
            </span>
            <span className="text-xs font-mono font-bold uppercase transition-colors duration-300 block" style={{ color: activeTheme.tertiary }}>
              © 2024 PORTFOLIO. ALL RIGHTS RESERVED.
            </span>
          </div>

          {/* Right side social/actions bar matching Stitch icons */}
          <div className="flex items-center gap-4">
            {/* Codemeta action */}
            <button
              onClick={() => alert("Ushbu portfolio React 19, TypeScript, Tailwind v4 va Motion animatsiyalari yordamida eng yuqori standartlarda yasaldi.")}
              title="Kodni tahlil qilish"
              className="p-3 rounded-full hover:bg-white/[0.06] border border-white/[0.04] text-on-surface-variant hover:text-white transition-all cursor-pointer active:scale-95"
            >
              <Code size={16} />
            </button>

            {/* Sharing link */}
            <button
              onClick={handleShareClick}
              title="Portfolio ulashish"
              className="p-3 rounded-full hover:bg-white/[0.06] border border-white/[0.04] text-on-surface-variant hover:text-white transition-all cursor-pointer active:scale-95"
            >
              <Share2 size={16} />
            </button>

            {/* Globe network */}
            <button
              onClick={() => window.open("https://github.com/unicartoon77", "_blank")}
              title="GitHub profil"
              className="p-3 rounded-full hover:bg-white/[0.06] border border-white/[0.04] text-on-surface-variant hover:text-white transition-all cursor-pointer active:scale-95"
            >
              <Globe size={16} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
