import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { Item, Label, Status } from "@/data/items/schema"
import { useState } from "react"
import ListSearchBarFilter from "./list-search-bar-status-filter"

export type ListSearchBarProps = {
  items: Item[]
  onSearch?: (
    query: string,
    statusFilter: Set<string>,
    labelFilter: Set<string>
  ) => void
  statuses: Status[]
  labels: Label[]
}

export default function ListSearchBar({
  items,
  onSearch,
  statuses,
  labels,
}: ListSearchBarProps) {
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<Set<string>>(
    new Set(["done", "not started"])
  )
  const [labelFilter, setLabelFilter] = useState<Set<string>>(new Set())

  return (
    <Field orientation="horizontal">
      <Input
        type="search"
        placeholder="Search..."
        onChange={(e) => {
          setQuery(e.target.value)
          onSearch?.(e.target.value, statusFilter, labelFilter)
        }}
      />
      <ListSearchBarFilter
        title="Status"
        items={items}
        filters={statuses}
        filterValue={statusFilter}
        onFilterChange={(newStatusFilter) => {
          setStatusFilter(newStatusFilter)
          onSearch?.(query, newStatusFilter, labelFilter)
        }}
      />
      <ListSearchBarFilter
        title="Label"
        items={items}
        filters={labels}
        filterValue={labelFilter}
        onFilterChange={(newLabelFilter) => {
          setLabelFilter(newLabelFilter)
          onSearch?.(query, statusFilter, newLabelFilter)
        }}
      />
    </Field>
  )
}
