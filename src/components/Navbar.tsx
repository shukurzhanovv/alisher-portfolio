import { useState, useEffect } from "react";
import { Menu, X, MessageSquare, Terminal, Sparkles, Mail, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ContactMessage } from "../types";

interface NavbarProps {
  currentTheme: {
    name: string;
    background: string;
    primary: string; // secondary-accent
    tertiary: string; // tertiary-accent
  };
  onThemeCycle: () => void;
  openContact: () => void;
}

export default function Navbar({ currentTheme, onThemeCycle, openContact }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [localMsgs, setLocalMsgs] = useState<ContactMessage[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Load sent messages
    const loadMsgs = () => {
      const stored = localStorage.getItem("portfolio_messages");
      if (stored) {
        try {
          setLocalMsgs(JSON.parse(stored));
        } catch (e) {
          console.error(e);
        }
      }
    };
    loadMsgs();
    window.addEventListener("storage", loadMsgs);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("storage", loadMsgs);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleClearMessages = () => {
    localStorage.removeItem("portfolio_messages");
    setLocalMsgs([]);
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-4 bg-surface-bg/75 backdrop-blur-xl border-b border-white/[0.08]"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            id="logo-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-xl font-display font-bold tracking-wider text-white hover:opacity-90 active:scale-95 transition-all"
          >
            <span
              className="w-3 h-3 rounded-full animate-pulse"
              style={{ backgroundColor: currentTheme.tertiary }}
            />
            PORTFOLIO
          </button>

          {/* Nav links Desktop */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-on-surface-variant">
            <button
              onClick={() => scrollToSection("intro")}
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Asosiy
            </button>
            <button
              onClick={() => scrollToSection("about-section")}
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Men Haqimda
            </button>
            <button
              onClick={() => scrollToSection("skills-section")}
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Texnologiyalar
            </button>
            <button
              onClick={() => scrollToSection("showcase-section")}
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Interaktiv UI & Tezkorlik
            </button>
            <button
              onClick={() => scrollToSection("projects-section")}
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Loyihalar
            </button>
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-3">
            {/* Theme Cycle button matches palette/accent design of Stitch */}
            <button
              id="theme-cycle-nav"
              onClick={onThemeCycle}
              title="Mavzuni almashtirish"
              className="p-2 rounded-full border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.05] text-[#bec6e0] cursor-pointer transition-all active:scale-95"
            >
              <Sparkles size={18} style={{ color: currentTheme.tertiary }} />
            </button>

            {/* Menu Hamburger */}
            <button
              id="nav-drawer-toggle"
              onClick={() => setIsOpen(true)}
              className="p-2 rounded-full border border-white/[0.08] hover:border-white/20 text-[#bec6e0] cursor-pointer transition-all active:scale-95 bg-white/[0.03]"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              id="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-surface-container-lowest z-50 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.div
              id="drawer-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-surface-bg border-l border-white/[0.08] p-8 z-55 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Header detail */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <Terminal size={18} className="text-neon-cyan" style={{ color: currentTheme.tertiary }} />
                    <span className="font-display font-bold tracking-wider text-white">YORDAMCHI MENYU</span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-full hover:bg-white/[0.08] text-on-surface-variant hover:text-white transition-colors cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Section Navigation list */}
                <div className="space-y-4 mb-10">
                  <span className="block text-xs font-semibold text-on-surface-variant tracking-wider uppercase mb-2">
                    Raqamli Xarita
                  </span>
                  {[
                    { id: "intro", label: "Bosh sahifa / Hero" },
                    { id: "about-section", label: "Men Haqimda" },
                    { id: "skills-section", label: "Texnologik Quvvatim" },
                    { id: "showcase-section", label: "Interaktiv UI & Tezlik" },
                    { id: "projects-section", label: "Mening Loyihalarim" }
                  ].map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className="w-full text-left py-3 px-4 rounded-lg bg-white/[0.02] border border-white/[0.03] hover:border-white/[0.1] hover:bg-white/[0.06] text-on-surface hover:text-white transition-all font-display font-medium text-sm flex items-center justify-between cursor-pointer group"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-on-surface-variant group-hover:translate-x-1 transition-transform">0{idx + 1}</span>
                    </button>
                  ))}
                </div>

                {/* Dynamic user messages log (Offline persistent Messages dashboard) */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-on-surface-variant tracking-wider uppercase flex items-center gap-1.5">
                      <MessageSquare size={12} style={{ color: currentTheme.primary }} />
                      Yuborilgan Xabarlar `{localMsgs.length}`
                    </span>
                    {localMsgs.length > 0 && (
                      <button
                        onClick={handleClearMessages}
                        className="text-[10px] text-red-400 hover:underline cursor-pointer"
                      >
                        Tozalash
                      </button>
                    )}
                  </div>

                  {localMsgs.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-white/[0.05] p-6 text-center text-xs text-on-surface-variant">
                      Siz xali hech qanday xabar yubormadingiz. Bog'lanish formidan yozishingiz mumkin.
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                      {localMsgs.map((msg) => (
                        <div
                          key={msg.id}
                          className="bg-white/[0.03] border border-white/[0.05] p-3 rounded-lg text-xs"
                        >
                          <div className="flex justify-between text-[10px] text-on-surface-variant mb-1 font-mono">
                            <span className="font-semibold text-white">{msg.name}</span>
                            <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div className="font-semibold text-neutral-200 mb-0.5">{msg.subject}</div>
                          <p className="text-on-surface-variant text-[11px] leading-relaxed italic">"{msg.message}"</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Status and interactive cycle element */}
              <div className="border-t border-white/[0.08] pt-6 flex flex-col gap-4">
                <div className="flex items-center justify-between text-xs text-on-surface-variant">
                  <span>Mavzu Holati:</span>
                  <span className="font-mono text-white text-[11px] px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                    {currentTheme.name}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={onThemeCycle}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] text-xs font-semibold text-white text-center cursor-pointer active:scale-95 transition-all"
                  >
                    Ranglarni o'zgartirish
                  </button>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      openContact();
                    }}
                    className="flex-1 py-2.5 px-4 rounded-lg text-xs font-semibold text-dark text-center cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1"
                    style={{ backgroundColor: currentTheme.tertiary, color: "#101415" }}
                  >
                    <Mail size={12} />
                    Tezkor Aloqa
                  </button>
                </div>

                <div className="text-center text-[11px] text-on-surface-variant/60 flex items-center justify-center gap-1 mt-2">
                  <span>Yasaldi</span>
                  <Heart size={10} className="text-red-500 fill-current animate-pulse" />
                  <span>bilan Azamat yordamida</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
