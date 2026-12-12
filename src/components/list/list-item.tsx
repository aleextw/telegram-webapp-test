import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemTitle,
} from "@/components/ui/item"
import type { Item as ItemSchema } from "@/data/items/schema"
import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { badgeColors, labels } from "@/data/items/data"
import ListItemDialog from "./list-item-dialog"
import { useState } from "react"
import { statuses } from "@/data/items/data"
import { formatDate } from "@/utils/datetime"

export type ListItemProps = {
  item: ItemSchema
}

export default function ListItem({ item }: ListItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  const status = statuses.find((l) => l.value === item.status)
  const label = labels.find((l) => l.value === item.label)

  return (
    <Item size="xs">
      <ItemContent onClick={() => setIsOpen(true)} className="w-100px">
        <ItemTitle>{item.title}</ItemTitle>
        <ItemDescription>{item.description}</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Badge className={badgeColors[status?.color || "blue"]}>
          {status?.label || ""}
        </Badge>
        <ChevronRightIcon />
      </ItemActions>
      <ItemFooter>
        <div className="flex gap-2">
          {item.label && (
            <Badge
              variant="outline"
              className={badgeColors[label?.color || "blue"]}
            >
              {label?.label}
            </Badge>
          )}
        </div>
        <div className="pr-8 text-muted-foreground">
          {formatDate(item.updatedAt)}
        </div>
      </ItemFooter>
      <ListItemDialog
        key={item.id}
        item={item}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
      />
    </Item>
  )
}
