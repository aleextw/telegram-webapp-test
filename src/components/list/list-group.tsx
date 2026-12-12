import { ItemGroup, ItemSeparator } from "@/components/ui/item"
import ListItem from "@/components/list/list-item"
import { Fragment } from "react/jsx-runtime"
import type { Item } from "@/data/items/schema"
import ListSearchBar from "./list-search-bar"
import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function ListGroup({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState<[string, Set<string>, Set<string>]>([
    "",
    new Set(),
    new Set(),
  ])

  return (
    <ItemGroup className="gap-0">
      <ListSearchBar
        items={items}
        onSearch={(query, statusFilter, labelFilter) => {
          setFilter([query, statusFilter, labelFilter])
        }}
      />
      <ScrollArea className="h-[calc(100dvh-12rem)] w-full shrink-0">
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
              <ListItem item={item} />
              {index < arr.length - 1 && <ItemSeparator />}
            </Fragment>
          ))}
      </ScrollArea>
    </ItemGroup>
  )
}
