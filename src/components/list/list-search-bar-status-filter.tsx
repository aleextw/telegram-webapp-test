import { cn } from "cn"
import { Check, PlusCircle } from "lucide-react"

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

import { type Item, type Status, type Label } from "@/data/items/schema"
import { StatusIcon } from "@/data/items/data"

export type ListSearchBarFilterProps = {
  title: string
  items: Item[]
  filterValue: Set<string>
  onFilterChange?: (filterValue: Set<string>) => void
} & ({ filters: Status[] } | { filters: Label[] })

export default function ListSearchBarFilter({
  title,
  items,
  filters,
  filterValue,
  onFilterChange,
}: ListSearchBarFilterProps) {
  const frequency = new Map<string, number>()
  items.forEach((item) => {
    frequency.set(item.status, (frequency.get(item.status) || 0) + 1)
  })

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
                    {"icon" in option && option.icon && (
                      <StatusIcon
                        name={option.icon}
                        className="size-4 text-muted-foreground"
                      />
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
                    onSelect={() => onFilterChange?.(new Set())}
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
