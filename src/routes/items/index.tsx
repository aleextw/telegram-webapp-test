import { getItems } from "@/clients/items/api"
import { columns } from "@/components/items/columns"
import { DataTable } from "@/components/items/data-table"
import { UserNav } from "@/components/items/user-nav"
import { createFileRoute } from "@tanstack/react-router"
import { useQuery } from "@tanstack/react-query"
import { Spinner } from "@/components/ui/spinner"

export const Route = createFileRoute('/items/')({
  component: ItemsPage,
})


function ItemsPage() {
  const { isPending, isError, data: items, error } = useQuery({
    queryKey: ['items'],
    queryFn: getItems,
  })

  if (isPending) {
    return <Spinner />
  }

  if (isError) {
    return <span>Error: {error.message}</span>
  }

  return (
      <div className="hidden h-full flex-1 flex-col gap-8 p-8 md:flex">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-semibold tracking-tight">
              Welcome back!
            </h2>
            <p className="text-muted-foreground">
              Here&apos;s a list of your items for this month.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <UserNav />
          </div>
        </div>
        <DataTable data={items} columns={columns} />
      </div>
  )
}