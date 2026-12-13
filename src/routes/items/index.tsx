import { getItems } from "@/clients/items/api"
import { columns } from "@/components/items/columns"
import { DataTable } from "@/components/items/data-table"
import { createFileRoute } from "@tanstack/react-router"
import { useQuery } from "@tanstack/react-query"
import { Spinner } from "@/components/ui/spinner"

export const Route = createFileRoute("/items/")({
  staticData: {
    title: "Items Table",
  },
  component: ItemsPage,
})

function ItemsPage() {
  const {
    isPending,
    isError,
    data: items,
    error,
  } = useQuery({
    queryKey: ["items"],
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
      <DataTable data={items} columns={columns} />
    </div>
  )
}
