import type { languages, ui } from "@/i18n/ui"
import impactlabs from "@/assets/work-experiences/impactlabs.png"
import CollapsibleItem, { type Item } from "./collapsible-item"

const WORK_EXPERIENCES: Record<keyof typeof languages, Item[]> = {
  en: [
    {
      avatarUrl: impactlabs.src,
      organization: "Impactlabs",
      title: "Full stack developer",
      description:
        "Managing end-to-end development across Flutter mobile apps, NextJS web platform, and FastAPI backend for multiple client requests, including ERP system and IoT solutions. Collaborated closely with product owners, UI/UX designers, and business stakeholder to translate requirements into technology.",
      from: "2023",
      to: "2026",
    },
  ],
  id: [
    {
      avatarUrl: impactlabs.src,
      organization: "Impactlabs",
      title: "Full stack developer",
      description:
        "Mengelola pengembangan end-to-end mobile apps Flutter, platform web NextJS, dan backend FastAPI untuk berbagai klien, termasuk sistem ERP dan IoT. Berkolaborasi dengan product owners, desainer UI/UX, dan stakeholder bisnis untuk mengubah kebutuhan klien menjadi solusi teknologi.",
      from: "2023",
      to: "2026",
    },
  ],
}

type WorkExperiencesProps = {
  lang: keyof typeof ui
}

export default function WorkExperiences({ lang }: WorkExperiencesProps) {
  const data = WORK_EXPERIENCES[lang]

  return (
    <div className="flex flex-col gap-4">
      {data.map((item) => {
        return <CollapsibleItem key={item.organization} item={item} />
      })}
    </div>
  )
}
