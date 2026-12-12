import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { Item } from "@/data/items/schema"
import { useState } from "react"
import ListSearchBarFilter from "./list-search-bar-status-filter"

import { statuses, labels } from "@/data/items/data"

export type ListSearchBarProps = {
  items: Item[]
  onSearch?: (
    query: string,
    statusFilter: Set<string>,
    labelFilter: Set<string>
  ) => void
}

export default function ListSearchBar({ items, onSearch }: ListSearchBarProps) {
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<Set<string>>(new Set())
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
        onFilterChange={(newStatusFilter) => {
          setStatusFilter(newStatusFilter)
          onSearch?.(query, newStatusFilter, labelFilter)
        }}
      />
      <ListSearchBarFilter
        title="Label"
        items={items}
        filters={labels.map((label) => ({
          value: label.value,
          label: label.label,
          icon: undefined,
        }))}
        onFilterChange={(newLabelFilter) => {
          setLabelFilter(newLabelFilter)
          onSearch?.(query, statusFilter, newLabelFilter)
        }}
      />
    </Field>
  )
}
