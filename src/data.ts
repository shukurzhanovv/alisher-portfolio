import { Project, SkillDetail } from "./types";

export const AVATARS = [
  {
    url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
    caption: "Morfologik Portret",
    role: "Full-stack Developer"
  },
  {
    url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop",
    caption: "Smart Kasual",
    role: "UI/UX Designer"
  },
  {
    url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    caption: "Injiniring Studiologiyasi",
    role: "Texnik Lider"
  }
];

export const SKILLS: SkillDetail[] = [
  {
    name: "React.js",
    iconName: "Atom",
    description: "Komponentli arxitektura, Custom hooklar, Context va massiv re-renderlarsiz yuqori unumdorlik.",
    level: 95,
    projectsCount: 18,
    experienceYears: 5
  },
  {
    name: "Tailwind CSS",
    iconName: "Palette",
    description: "Sinf darajasidagi utility dizayni, moslashuvchan grid va murakkab modern glassmorphism effekti.",
    level: 98,
    projectsCount: 25,
    experienceYears: 5
  },
  {
    name: "Node.js",
    iconName: "Cpu",
    description: "Tezkor Express serverlar, realtime websocketlar va xavfsiz API shlyuzlarini yaratish va qo'llab-quvvatlash.",
    level: 90,
    projectsCount: 14,
    experienceYears: 4
  },
  {
    name: "PostgreSQL",
    iconName: "Database",
    description: "Ma'lumotlar bazasini modellashtirish, munosabatlar va indeksatsiyani optimallashtirish so'rovlari.",
    level: 85,
    projectsCount: 10,
    experienceYears: 3
  },
  {
    name: "Figma",
    iconName: "PenTool",
    description: "Vektorli maketlar, interaktiv Stitch prototiplari, dizayn tizimlari va rang psixologiyasi.",
    level: 92,
    projectsCount: 30,
    experienceYears: 5
  },
  {
    name: "TypeScript",
    iconName: "FileCode2",
    description: "Tizimli tiplash, interfeyslar, abstraktsiyalar, buglarsiz barqaror dasturlar ishlab chiqish.",
    level: 94,
    projectsCount: 20,
    experienceYears: 4
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "E-Makon Eco SaaS Platformasi",
    category: "web",
    description: "Yashil texnologiyalar va resurslar monitoringi osonlashtirilgan veb boshqaruv paneli. Silliq animatsiyalar bilan optimallashtirilgan.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
    tags: ["React.js", "Tailwind CSS", "Node.js", "D3.js"],
    features: [
      "Real vaqtda tabiat resurslari monitoringi",
      "Dynamic bento-grid inter Aktiv panellari",
      "D3 integratsiyalangan interaktiv xaritalar va grafiklar",
      "99% Lighthouse Tezlik natijasi"
    ],
    lighthouseScore: 99
  },
  {
    id: "p2",
    title: "PayMe Dashboard Redizayni",
    category: "ui",
    description: "Moliya va to'lovlarni oson nazorat qilishga mo'ljallangan yuqori toifali nozik glassmorphic dizayn ishi va prototipi.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
    tags: ["Figma", "Tailwind CSS", "Interaktiv UI", "Motion"],
    features: [
      "Glassmorphism effektli moliya kartochkalari",
      "Foydalanuvchi xatti-harakatlariga moslashuvchi yorug'lik effektlari",
      "Interaktiv tranzaktsiyalar tarixi filtri",
      "Loyiha to'liq Stitch dizayn andozasida ishlab chiqilgan"
    ],
    lighthouseScore: 100
  },
  {
    id: "p3",
    title: "Zamon AI Chat Portal",
    category: "backend",
    description: "Integratsiyalangan GPT/Gemini neyrotarmoqlari yordamida uzbektili matnlar va rasmlarni tahlil qilish hamda yaratish tizimi.",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=600&auto=format&fit=crop",
    tags: ["Node.js", "PostgreSQL", "Gemini API", "TypeScript"],
    features: [
      "Xavfsiz server-side Gemini API orqali so'rovlar",
      "Sessiyalar tarixini PostgreSQL ma'lumotlar bazasida saqlash",
      "Foydalanuvchilarni autentifikatsiya qilish va limitlarni boshqarish",
      "Real-vaqtda javob qaytarish oqimi (streaming answers)"
    ],
    lighthouseScore: 97
  }
];
