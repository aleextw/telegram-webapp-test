import { createFileRoute } from "@tanstack/react-router"
import { getItems, getLabels, getStatuses } from "@/clients/items/api"
import { useQuery } from "@tanstack/react-query"
import ListGroup from "@/components/list/list-group"
import LoadingSpinner from "@/components/loading/loading-spinner"

export const Route = createFileRoute("/items/mobile")({
  staticData: {
    title: "My Tasks",
  },
  component: ItemsPage,
})

function ItemsPage() {
  const {
    isPending: isItemsPending,
    isError: isItemsError,
    data: items,
    error: itemsError,
  } = useQuery({
    queryKey: ["items"],
    queryFn: getItems,
  })

  const {
    isPending: isLabelsPending,
    isError: isLabelsError,
    data: labels,
    error: labelsError,
  } = useQuery({ queryKey: ["labels"], queryFn: getLabels })

  const {
    isPending: isStatusesPending,
    isError: isStatusesError,
    data: statuses,
    error: statusesError,
  } = useQuery({ queryKey: ["statuses"], queryFn: getStatuses })

  if (isItemsPending || isLabelsPending || isStatusesPending) {
    return <LoadingSpinner />
  }

  if (isItemsError || isLabelsError || isStatusesError) {
    return (
      <span>
        Error:{" "}
        {isItemsError
          ? itemsError.message
          : isLabelsError
            ? labelsError.message
            : isStatusesError
              ? statusesError.message
              : ""}
      </span>
    )
  }
  return (
    <div className="flex h-full flex-1 flex-col gap-2 p-2 pt-0">
      <ListGroup items={items} labels={labels} statuses={statuses} />
    </div>
  )
}
