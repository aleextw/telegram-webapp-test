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
import { motion, useReducedMotion } from "motion/react"

import {
  SwipeAction,
  SwipeActions,
  SwipeContent,
  SwipeItem,
} from "@/components/swipe-actions"
import useUpdateItem from "@/hooks/items/update-items"
export type ListItemProps = {
  item: ItemSchema
}

export default function ListItem({ item }: ListItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const status = statuses.find((l) => l.value === item.status)
  const label = labels.find((l) => l.value === item.label)

  const mutation = useUpdateItem()

  async function markAsDone() {
    mutation.mutate({ id: item.id, itemUpdate: { status: "done" } })
  }

  async function markAsCancelled() {
    mutation.mutate({ id: item.id, itemUpdate: { status: "cancelled" } })
  }

  const DoneIcon = statuses.find((status) => status.value === "done")?.icon
  const CancelIcon = statuses.find(
    (status) => status.value === "cancelled"
  )?.icon

  return (
    <SwipeItem
      key={item.id}
      render={
        <motion.li
          layout={!shouldReduceMotion}
          exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.1 }
              : { duration: 0.22, ease: [0.32, 0.72, 0, 1] }
          }
        />
      }
    >
      <SwipeActions side="left" fullSwipe>
        <SwipeAction
          className="rounded-xl bg-sky-500 text-white"
          onClick={markAsDone}
        >
          {DoneIcon && <DoneIcon />}
          Done
        </SwipeAction>
      </SwipeActions>

      <SwipeActions side="right" fullSwipe>
        <SwipeAction
          className="rounded-xl bg-red-500 text-white"
          onClick={markAsCancelled}
        >
          {CancelIcon && <CancelIcon />}
          Cancel
        </SwipeAction>
      </SwipeActions>

      <SwipeContent>
        <Item size="xs">
          <ItemContent onClick={() => setIsOpen(true)} className="w-100px">
            <ItemTitle>{item.title}</ItemTitle>
            <ItemDescription>{item.description}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge className={badgeColors[status?.color || "blue"]}>
              {status?.icon && (
                <status.icon className="size-4 text-muted-foreground" />
              )}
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
      </SwipeContent>
    </SwipeItem>
  )
}
