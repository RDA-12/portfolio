import type { ImageMetadata } from "astro"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import type { languages, ui } from "@/i18n/ui"
import impactlabs from "@/assets/work-experiences/impactlabs.png"

type WorkExperience = {
  icon?: ImageMetadata
  company: string
  title: string
  description: string
  from: string
  to?: string
}

const WORK_EXPERIENCES: Record<keyof typeof languages, WorkExperience[]> = {
  en: [
    {
      icon: impactlabs,
      company: "Impactlabs",
      title: "Full stack developer",
      description:
        "Managing end-to-end development across Flutter mobile apps, NextJS web platform, and FastAPI backend for multiple client requests, including ERP system and IoT solutions. Collaborated closely with product owners, UI/UX designers, and business stakeholder to translate requirements into technology.",
      from: "2023",
      to: "2026",
    },
  ],
  id: [
    {
      icon: impactlabs,
      company: "Impactlabs",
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
        return <WorkExperienceItem key={item.company} item={item} />
      })}
    </div>
  )
}

type WorkExperienceItemProps = {
  item: WorkExperience
}

function WorkExperienceItem({ item }: WorkExperienceItemProps) {
  return (
    <Collapsible>
      <CollapsibleTrigger className="w-full">
        <div className="flex flex-row items-center gap-4">
          <Avatar size="lg">
            {item.icon && <AvatarImage src={item.icon.src} />}
            <AvatarFallback>
              {item.company.slice(0, 3).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-1 flex-col items-start">
            <h3 className="text-base font-bold">{item.company}</h3>
            <p className="text-muted-foreground text-sm">{item.title}</p>
          </div>
          <p className="text-muted-foreground text-sm">
            {item.from} - {item.to}
          </p>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent className="data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down mt-4 transition-all">
        <p className="text-muted-foreground text-base">{item.description}</p>
      </CollapsibleContent>
    </Collapsible>
  )
}
