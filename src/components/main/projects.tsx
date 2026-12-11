import type { ui } from "@/i18n/ui"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { useTranslations } from "@/i18n/utils"
import { Link } from "lucide-react"

type Project = {
  title: string
  slug: string
  description: string
  dates: string
  thumbnailUrl: string
  technologies: string[]
}

const PROJECTS: Record<keyof typeof ui, Project[]> = {
  en: [
    {
      title: "Kamar Gadget ERP",
      slug: "kamar-gadget-erp",
      dates: "2026 - 2026",
      description:
        "Built an ERP system end-to-end with Flutter, NextJS, FastAPI, and PostgreSQL. Ensured financial data precision by using decimal type instead of float/double to prevent floating-point rounding error.",
      technologies: [
        "Dart",
        "Flutter",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "TypeScript",
        "Next.js",
      ],
      thumbnailUrl: "/projects/kamar-gadget-erp/thumbnail.png",
    },
    {
      title: "Smart Mushroom Cultivation System",
      slug: "smart-mushroom-iot",
      dates: "2025 - 2025",
      description:
        "Built mobile apps to help mushroom cultivation with Flutter. Monitoring realtime IoT devices and remotely control them through Firebase realtime database.",
      technologies: ["Dart", "Flutter", "Firebase"],
      thumbnailUrl: "/projects/smart-mushroom/thumbnail.jpg",
    },
    {
      title: "MyHazim",
      slug: "my-hazim",
      dates: "2023 - 2024",
      description:
        "An interactive learning apps to helps children develop their speech (in Bahasa Indonesia). Leveraged Speech-to-text to test voice articulation.",
      technologies: ["Dart", "Flutter", "Firebase", "Xendit"],
      thumbnailUrl: "/projects/my-hazim/thumbnail.png",
    },
    {
      title: "Evobird",
      slug: "evobird-ai-chatbot",
      dates: "2024 - 2025",
      description:
        "An omnichannel messaging apps that allow users to manage various messaging channels in just 1 platform. Leveraged OpenAI model to create AI agent that can take order, save new customer data, and give answer based on dynamic product knowledge.",
      technologies: [
        "TypeScript",
        "Next.js",
        "Firebase",
        "Chakra UI",
        "Xendit",
        "OpenAI API",
      ],
      thumbnailUrl: "/projects/evobird/thumbnail.png",
    },
  ],
  id: [
    {
      title: "Kamar Gadget ERP",
      slug: "kamar-gadget-erp",
      dates: "2026 - 2026",
      description:
        "Membangun sistem ERP end-to-end dengan Flutter, NextJS, FastAPI, dan PostgreSQL. Memastikan keakuratan data finansial dengan menggunakan tipe data desimal, bukan float/double untuk mencegah floating-point rounding errors.",
      technologies: [
        "Dart",
        "Flutter",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "TypeScript",
        "Next.js",
      ],
      thumbnailUrl: "/projects/kamar-gadget-erp/thumbnail.png",
    },
    {
      title: "Smart Mushroom Cultivation System",
      slug: "smart-mushroom-iot",
      dates: "2025 - 2025",
      description:
        "Membangung aplikasi mobile untuk membantu pembudidayaan jamur dengan Flutter. Memonitor perangkat IoT secara realtim dan mengontrol mereka dari jarak jauh melalui Firebase realtime database.",
      technologies: ["Dart", "Flutter", "Firebase"],
      thumbnailUrl: "/projects/smart-mushroom/thumbnail.jpg",
    },
    {
      title: "MyHazim",
      slug: "my-hazim",
      dates: "2023 - 2024",
      description:
        "Aplikasi pembelajaran yang interaktif untuk membantu anak-anak mengembangkan skill berbicara (dalam Bahasa Indonesia). Memanfaatkan Speech-to-text untuk test artikulasi.",
      technologies: ["Dart", "Flutter", "Firebase", "Xendit"],
      thumbnailUrl: "/projects/my-hazim/thumbnail.png",
    },
    {
      title: "Evobird",
      slug: "evobird-ai-chatbot",
      dates: "2024 - 2025",
      description:
        "Aplikasi messaging omnichannel yang memungkinkan pengguna untuk mengatur berbagai channel messaging dalam 1 platform saja. Memanfaatkan model OpenAI untuk membuat AI agent yang bisa merekam pesanan, mengyimpan data pelanggan, dan memberikan jawaban berdasarkan pengetahuan yang telah diatur",
      technologies: [
        "TypeScript",
        "Next.js",
        "Firebase",
        "Chakra UI",
        "Xendit",
        "OpenAI API",
      ],
      thumbnailUrl: "/projects/evobird/thumbnail.png",
    },
  ],
}

type ProjectsProps = {
  lang: keyof typeof ui
}

export default function Projects({ lang }: ProjectsProps) {
  const data = PROJECTS[lang].slice(0, 4)

  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
      {data.map((project) => {
        return <ProjectItem key={project.slug} project={project} lang={lang} />
      })}
    </div>
  )
}

type ProjectItemProps = {
  lang: keyof typeof ui
  project: Project
}

function ProjectItem({ project, lang }: ProjectItemProps) {
  const t = useTranslations(lang)

  return (
    <Card>
      <img
        src={project.thumbnailUrl}
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover"
      />
      <CardHeader className="flex flex-1 flex-col gap-4">
        <div className="flex w-full flex-col gap-1">
          <CardTitle className="truncate">{project.title}</CardTitle>
          <Badge variant={"secondary"}>{project.dates}</Badge>
        </div>
        <CardDescription className="flex-1">
          {project.description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="justify-end">
        <Button variant={"ghost"} asChild>
          <a href={`/${lang}/projects/${project.slug}`}>
            <Link />
            {t("seeDetail")}
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
