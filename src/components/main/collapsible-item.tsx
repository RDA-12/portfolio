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
  return (
    <Collapsible>
      <CollapsibleTrigger className="hover:bg-secondary w-full rounded-2xl p-2">
        <div className="flex flex-row items-center gap-4">
          <Avatar size="lg">
            {item.avatarUrl && <AvatarImage src={item.avatarUrl} />}
            <AvatarFallback>
              {item.organization.slice(0, 3).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-1 flex-col items-start">
            <h3 className="text-base font-bold">{item.organization}</h3>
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
