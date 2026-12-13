import { createFileRoute } from "@tanstack/react-router"
import { Spinner } from "@/components/ui/spinner"
import { getItems } from "@/clients/items/api"
import { useQuery } from "@tanstack/react-query"
import ListGroup from "@/components/list/list-group"

export const Route = createFileRoute("/items/mobile")({
  staticData: {
    title: "My Tasks",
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
    <div className="flex h-full flex-1 flex-col gap-2 p-2 pt-0">
      <ListGroup items={items} />
    </div>
  )
}
