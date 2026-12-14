import { ItemGroup, ItemSeparator } from "@/components/ui/item"
import ListItem from "@/components/list/list-item"
import { Fragment } from "react/jsx-runtime"
import type { Item, Label, Status } from "@/data/items/schema"
import ListSearchBar from "./list-search-bar"
import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CreateButton } from "../create-button/create-button"
import ListItemDialog from "./list-item-dialog"
import { AnimatePresence } from "motion/react"
import { SwipeRoot } from "@/components/swipe-actions"

export type ListGroupProps = {
  items: Item[]
  labels: Label[]
  statuses: Status[]
}

export default function ListGroup({ items, labels, statuses }: ListGroupProps) {
  const [filter, setFilter] = useState<[string, Set<string>, Set<string>]>([
    "",
    new Set(["not started", "done"]),
    new Set(),
  ])
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ItemGroup className="gap-0">
      <ListSearchBar
        items={items}
        onSearch={(query, statusFilter, labelFilter) => {
          setFilter([query, statusFilter, labelFilter])
        }}
        labels={labels}
        statuses={statuses}
      />
      <ScrollArea className="h-[calc(100vh-7rem)] w-full shrink-0">
        <SwipeRoot render={<ul role="list" />}>
          <AnimatePresence initial={false}>
            {items
              .filter((item) => {
                const [query, statusFilter, labelFilter] = filter
                return (
                  item.title.toLowerCase().includes(query.toLowerCase()) &&
                  (statusFilter.size === 0 || statusFilter.has(item.status)) &&
                  (labelFilter.size === 0 || labelFilter.has(item.label))
                )
              })
              .map((item, index, arr) => (
                <Fragment key={item.id}>
                  <ListItem item={item} labels={labels} statuses={statuses} />
                  {index < arr.length - 1 && <ItemSeparator />}
                </Fragment>
              ))}
          </AnimatePresence>
        </SwipeRoot>
      </ScrollArea>
      <CreateButton onClick={() => setIsOpen(true)} />
      <ListItemDialog
        mode={"create"}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        labels={labels}
        statuses={statuses}
      />
    </ItemGroup>
  )
}
