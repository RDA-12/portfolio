import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible"

export type Item = {
  avatarUrl?: string
  organization: string
  title: string
  description: string
  from: string
  to: string
}

type CollapsibleItemProps = {
  item: Item
}

export default function CollapsibleItem({ item }: CollapsibleItemProps) {
  const [open, setOpen] = useState(false)

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="hover:bg-secondary w-full rounded-2xl p-2">
        <div className="flex flex-row items-center gap-4">
          <Avatar size="lg">
            {item.avatarUrl && <AvatarImage src={item.avatarUrl} />}
            <AvatarFallback>
              {item.organization.slice(0, 3).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-1 flex-col items-start">
            <div className="flex items-center gap-2">
              <h3 className="line-clamp-1 flex-1 text-start text-base font-bold">
                {item.organization}
              </h3>
              {open ? (
                <ChevronDown size={16} className="text-muted-foreground" />
              ) : (
                <ChevronUp size={16} className="text-muted-foreground" />
              )}
            </div>
            <p className="text-muted-foreground line-clamp-1 text-start text-sm">
              {item.title}
            </p>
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
