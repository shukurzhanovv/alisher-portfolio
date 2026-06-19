import { useState } from "react";
import { Sparkles, Award, Users, ThumbsUp, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface AboutProps {
  currentTheme: {
    primary: string;
    tertiary: string;
  };
}

export default function About({ currentTheme }: AboutProps) {
  const [activeStat, setActiveStat] = useState<string | null>(null);

  const stats = [
    {
      id: "exp",
      value: "5+",
      label: "Yillik Tajriba",
      detail: "Sifatli dasturiy ta'minot yaratish va professional dizayn bo'yicha 5 yildan ortiq doimiy o'sish.",
      icon: Calendar,
    },
    {
      id: "projects",
      value: "30+",
      label: "Topulgan Loyihalar",
      detail: "SaaS loyihalar, interaktiv web-dasturlar va nozik grafik prototiplarning muvaffaqiyatli ishga tushirilishi.",
      icon: Award,
    },
    {
      id: "happy",
      value: "99%",
      label: "Mijoz Mamnunligi",
      detail: "Doimiy aloqa, vaqtida yetkazish va kutilgandan ortiq sifatni taqdim etish kafolati.",
      icon: ThumbsUp,
    },
  ];

  return (
    <section id="about-section" className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12 relative overflow-hidden">
      {/* Dynamic graphic glow */}
      <div
        className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full filter blur-[155px] opacity-5 pointer-events-none"
        style={{ backgroundColor: currentTheme.tertiary }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* About Paragraph content column */}
        <div id="about-text-column" className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="text-3xl font-display font-bold tracking-tight text-white uppercase relative inline-block pb-3">
              MEN HAQIMDA
              <span
                className="absolute bottom-0 left-0 h-1.5 rounded-full transition-all duration-500 w-32"
                style={{ backgroundColor: currentTheme.tertiary }}
              />
            </h2>
          </div>

          <div className="space-y-6 text-on-surface text-[15px] sm:text-base leading-relaxed">
            <p>
              Men 5 yildan ortiq vaqt davomida zamonaviy veb-texnologiyalar olamida innovatsion yechimlar yaratib
              kelmoqdaman. Mening maqsadim — texnologiya va estetikani birlashtirib, foydalanuvchilar uchun
              unutilmas tajribalar yaratish.
            </p>
            <p>
              Har bir loyiha men uchun yangi bir san'at asari. Men murakkab muammolarga oddiy va chiroyli yechimlar topishni
              yaxshi ko'raman. Sizning g'oyangizni mukammal raqamli haqiqatga aylantirish uchun men bu yerdaman.
            </p>
          </div>
        </div>

        {/* Stats Column (Desktop: Right columns) */}
        <div id="about-stats-column" className="lg:col-span-5 space-y-6">
          <div className="text-xs font-mono tracking-widest text-[#bec6e0] uppercase flex items-center gap-2">
            <Sparkles size={12} className="text-neon-cyan" style={{ color: currentTheme.tertiary }} />
            Asosiy ko'rsatkichlar (Bosib ko'ring)
          </div>

          <div className="grid grid-cols-1 gap-4">
            {stats.map((stat) => {
              const IconComponent = stat.icon;
              const isSelected = activeStat === stat.id;
              
              return (
                <div
                  key={stat.id}
                  onClick={() => setActiveStat(isSelected ? null : stat.id)}
                  className={`p-5 rounded-2xl bg-surface-container-low border hover:border-white/[0.12] transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-white/20 bg-surface-container"
                      : "border-white/[0.05]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className="p-3 rounded-xl bg-white/[0.03]"
                        style={{ color: currentTheme.tertiary }}
                      >
                        <IconComponent size={20} />
                      </div>
                      <div>
                        <span className="block text-2xl font-display font-bold text-white leading-none">
                          {stat.value}
                        </span>
                        <span className="text-xs font-sans text-on-surface-variant font-medium mt-1 block">
                          {stat.label}
                        </span>
                      </div>
                    </div>
                    <span
                      className="text-[10px] font-mono tracking-widest text-on-surface-variant group-hover:text-white"
                      style={{ color: isSelected ? currentTheme.tertiary : undefined }}
                    >
                      {isSelected ? "YOPISH" : "BATAFSIL"}
                    </span>
                  </div>

                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-3 border-t border-white/[0.05]"
                    >
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        {stat.detail}
                      </p>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
