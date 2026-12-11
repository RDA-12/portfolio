import type { ReactElement, SVGProps } from "react"
import { Github } from "../svgs/github"
import { Linkedin } from "../svgs/linkedin"
import { Mail } from "lucide-react"
import { Email } from "../svgs/email"
import { Button } from "../ui/button"

type Social = {
  name: string
  url: string
  icon: (props: SVGProps<SVGSVGElement>) => ReactElement
}

const SOCIALS: Social[] = [
  {
    name: "Github",
    icon: Github,
    url: "https://github.com/RDA-12",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/in/ridwandwiadani",
  },
  {
    name: "Email",
    icon: Email,
    url: "mailto:ridwandani12@gmail.com",
  },
]

export default function Socials() {
  return (
    <div className="flex flex-row flex-wrap gap-1">
      {SOCIALS.map((social) => {
        return (
          <Button key={social.name} variant={"secondary"} asChild>
            <a href={social.url} target="_blank">
              <social.icon />
              {social.name}
            </a>
          </Button>
        )
      })}
    </div>
  )
}
