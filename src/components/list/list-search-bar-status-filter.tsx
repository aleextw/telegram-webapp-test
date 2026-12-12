import { cn } from "cn"
import { Check, PlusCircle, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"

import { type Item } from "@/data/items/schema"
import { useState } from "react"

export type ListSearchBarFilterProps = {
  title: string
  items: Item[]
  filters: { value: string; label: string; icon: LucideIcon | undefined }[]
  onFilterChange?: (filterValue: Set<string>) => void
}

export default function ListSearchBarFilter({
  title,
  items,
  filters,
  onFilterChange,
}: ListSearchBarFilterProps) {
  const frequency = new Map<string, number>()
  items.forEach((item) => {
    frequency.set(item.status, (frequency.get(item.status) || 0) + 1)
  })

  const [filterValue, setFilterValue] = useState<Set<string>>(new Set())

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" size="sm" className="h-8 border-dashed">
            <PlusCircle />
            {title}
            {filterValue?.size > 0 && (
              <>
                <Separator orientation="vertical" className="mx-2 h-4" />
                <Badge
                  variant="secondary"
                  className="rounded-sm px-1 font-normal lg:hidden"
                >
                  {filterValue.size}
                </Badge>
                <div className="hidden gap-1 lg:flex">
                  {filterValue.size > 2 ? (
                    <Badge
                      variant="secondary"
                      className="rounded-sm px-1 font-normal"
                    >
                      {filterValue.size} selected
                    </Badge>
                  ) : (
                    filters
                      .filter((option) => filterValue.has(option.value))
                      .map((option) => (
                        <Badge
                          variant="secondary"
                          key={option.value}
                          className="rounded-sm px-1 font-normal"
                        >
                          {option.label}
                        </Badge>
                      ))
                  )}
                </div>
              </>
            )}
          </Button>
        }
      />
      <PopoverContent className="w-[200px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Filter statuses..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {filters.map((option) => {
                const isSelected = filterValue.has(option.value)
                return (
                  <CommandItem
                    key={option.value}
                    onSelect={() => {
                      if (isSelected) {
                        filterValue.delete(option.value)
                      } else {
                        filterValue.add(option.value)
                      }
                      const filterValues = new Set(filterValue)
                      setFilterValue(
                        filterValues.size > 0 ? filterValues : new Set()
                      )
                      onFilterChange?.(filterValues)
                    }}
                  >
                    <div
                      className={cn(
                        "flex size-4 items-center justify-center rounded-[4px] border",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-input [&_svg]:invisible"
                      )}
                    >
                      <Check className="size-3.5 text-primary-foreground" />
                    </div>
                    {option.icon && (
                      <option.icon className="size-4 text-muted-foreground" />
                    )}
                    <span>{option.label}</span>
                    {frequency.get(option.value) && (
                      <span className="ml-auto flex size-4 items-center justify-center font-mono text-xs text-muted-foreground">
                        {frequency.get(option.value)}
                      </span>
                    )}
                  </CommandItem>
                )
              })}
            </CommandGroup>
            {filterValue.size > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem
                    onSelect={() => setFilterValue(new Set())}
                    className="justify-center text-center"
                  >
                    Clear filters
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
