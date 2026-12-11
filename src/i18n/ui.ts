export const languages = {
  en: "English",
  id: "Indonesia",
}

export const DEFAULT_LANG = "en"

const en = {
  // Header
  title: "Hi, I am Ridwan",
  description:
    "I am a software engineer experienced managing end-to-end development across ERP, Messaging, IoT and AI-integrated systems",
  // About
  aboutTitle: "About",
  aboutDescription:
    "I love building systems to helps other people works. I spend a lot of my times with Flutter, React/NextJS, FastAPI, and NestJS to build that system. I can adapt with new technology. In fact, I was a mobile developer using Flutter at first, but transformed into developer who can build an entire system. So, I am happy when I could deliver great solutions for users.",
  workExperiencesTitle: "Work Experiences",
  skillsTitle: "Skills",
  educationsTitle: "Educations",
  projectsTitle: "Featured Projects",
  seeDetail: "See detail",
  back: "Back",
} as const

const id: Record<keyof typeof en, string> = {
  // Header
  title: "Hi, Saya Ridwan",
  description:
    "Saya adalah seorang software engineer berpengalaman mengelola pengembangan end-to-end untuk sistem terintegrasi dengan AI, ERP, Messaging, IoT, dan ",
  // About
  aboutTitle: "About",
  aboutDescription:
    "Saya suka membuat sistem untuk membantu pekerjaan orang lain. Saya menghabiskan banyak waktu dengan Flutter, React/NextJS, FastAPI, dan NestJS untuk membuat sistem tersebut. Saya bisa beradaptasi dengan teknologi baru. Bahkan, awalnya Saya adalah seorang mobile developer yang menggunakan Flutter, tapi bertransformasi menjadi developer yang bisa membuat seluruh sistem. Jadi, Saya senang ketika bisa memberikan solusi untuk users.",
  workExperiencesTitle: "Pengalaman Kerja",
  skillsTitle: "Skills",
  educationsTitle: "Pendidikan",
  projectsTitle: "Featured Projects",
  seeDetail: "Lihat detail",
  back: "Kembali",
} as const

export const ui = {
  en: en,
  id: id,
} as const
