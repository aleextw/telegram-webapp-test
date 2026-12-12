import { createFileRoute } from "@tanstack/react-router"
import { Spinner } from "@/components/ui/spinner"
import { getItems } from "@/clients/items/api"
import { useQuery } from "@tanstack/react-query"
import ListGroup from "@/components/list/list-group"

export const Route = createFileRoute("/items/mobile")({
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
      <div className="flex items-center justify-between gap-2">
        <div className="w-full">
          <h2 className="text-center text-2xl font-semibold tracking-tight">
            My Tasks
          </h2>
        </div>
      </div>
      <ListGroup items={items} />
    </div>
  )
}
