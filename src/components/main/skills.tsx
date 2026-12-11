import type { ReactElement, SVGProps } from "react"
import { Flutter } from "../svgs/flutter"
import { Dart } from "../svgs/dart"
import { Firebase } from "../svgs/firebase"
import { Python } from "../svgs/python"
import { Fastapi } from "../svgs/fastapi"
import { Typescript } from "../svgs/typescript"
import { Nodejs } from "../svgs/nodejs"
import { React } from "../svgs/react"
import { NextJs } from "../svgs/nextjs"
import { NestJS } from "../svgs/nestjs"
import { Postgresql } from "../svgs/postgresql"
import { Docker } from "../svgs/docker"
import { GCP } from "../svgs/gcp"

type Skill = {
  icon: (props: SVGProps<SVGSVGElement>) => ReactElement
  name: string
}

const SKILLS: Skill[] = [
  { name: "Flutter", icon: Flutter },
  { name: "Dart", icon: Dart },
  { name: "Firebase", icon: Firebase },
  { name: "Python", icon: Python },
  { name: "FastAPI", icon: Fastapi },
  { name: "Typescript", icon: Typescript },
  { name: "Nodejs", icon: Nodejs },
  { name: "Reactjs", icon: React },
  { name: "Nextjs", icon: NextJs },
  { name: "nestjs", icon: NestJS },
  { name: "Postgres", icon: Postgresql },
  { name: "Docker", icon: Docker },
  { name: "GCP", icon: GCP },
]

export default function Skills() {
  return (
    <div className="flex flex-row flex-wrap gap-2">
      {SKILLS.map((skill) => (
        <div
          key={skill.name}
          className="hover:bg-secondary hover:text-secondary-foreground flex flex-row items-center gap-2 rounded-4xl border bg-transparent px-4 py-2"
        >
          <skill.icon className="size-4 md:size-6" />
          <span className="text-sm md:text-base">{skill.name}</span>
        </div>
      ))}
    </div>
  )
}
