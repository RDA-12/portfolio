import type { ui } from "@/i18n/ui"
import type { Item } from "./collapsible-item"
import CollapsibleItem from "./collapsible-item"
import upi from "@/assets/educations/upi.png"

const EDUCATIONS: Record<keyof typeof ui, Item[]> = {
  en: [
    {
      avatarUrl: upi.src,
      organization: "Universitas Pendidikan Indonesia",
      title: "Bachelor of Engineering, Electrical Engineering",
      description:
        "Design and built two factor home door lock (face recognition and OTP) with AI-integrated monitoring system for final project. Used Raspberry PI, Google Coral USB, and Python for door lock and monitoring system, GCP to store live stream video and metadata, and Flutter to receive warning notification and see live stream video.",
      from: "2019",
      to: "2023",
    },
    {
      organization: "Alterra Academy",
      title: "Flutter from zero, to hero",
      description:
        "Learn from basic to advance on creating beutiful UI with Flutter. Built gym management apps collaborated with UI/UX, backend, and QA teams.",
      from: "2022",
      to: "2022",
    },
    {
      organization: "Orbit Future Academy",
      title: "AI for Startup",
      description:
        "Learn basic AI development in all domain (computer vision, NLP, and data science). Built AI-based inventory system that suggest which products needs to be restocked based on past data.",
      from: "2021",
      to: "2021",
    },
  ],
  id: [
    {
      avatarUrl: upi.src,
      organization: "Universitas Pendidikan Indonesia",
      title: "S1 Teknik, Teknik Elektro",
      description:
        "Desain dan membangun sistem pengunci pintu rumah dua faktor (face recognition dan OTP) dengan sistem monitoring yang terintegrasi dengan AI untuk proyek akhir skripsi. Menggunakan Raspberry PI, Google Coral USB, dan Python untuk sistem pengunci pintu dan monitoring, GCP untuk menyimpan video live stream dan metadata, dan Flutter untuk menerima notifikasi peringatan dan melihat video live stream.",
      from: "2019",
      to: "2023",
    },
    {
      organization: "Alterra Academy",
      title: "Flutter from zero, to hero",
      description:
        "Belajar dari dasar hingga lanjut dalam membuat UI dengan Flutter. Membuat aplikasi manajemen gym yang berkolaborasi dengan tim UI/UX, backend, dan QA.",
      from: "2022",
      to: "2022",
    },
    {
      organization: "Orbit Future Academy",
      title: "AI for Startup",
      description:
        "Belajar pengembangan AI dasar di semua domain (computer vision, NLP, dan data science). Membuat sistem inventory berbasis AI yang menyarankan produk mana yang perlu di re-stock berdasarkan data sebelumnya.",
      from: "2021",
      to: "2021",
    },
  ],
}

type EducationsProps = {
  lang: keyof typeof ui
}

export default function Educations({ lang }: EducationsProps) {
  const data = EDUCATIONS[lang]

  return (
    <div className="flex flex-col gap-4">
      {data.map((item) => {
        return <CollapsibleItem key={item.organization} item={item} />
      })}
    </div>
  )
}
