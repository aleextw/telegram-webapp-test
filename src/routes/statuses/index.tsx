import { getStatuses } from "@/clients/items/api"
import LoadingSpinner from "@/components/loading/loading-spinner"
import { useQuery } from "@tanstack/react-query"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/statuses/")({
  staticData: {
    title: "Statuses",
  },
  component: StatusPage,
})

function StatusPage() {
  const {
    isPending,
    isError,
    data: statuses,
    error,
  } = useQuery({
    queryKey: ["statuses"],
    queryFn: getStatuses,
  })

  if (isPending) {
    return <LoadingSpinner />
  }

  if (isError) {
    return <span>Error: {error.message}</span>
  }

  console.log(statuses)

  return <div className="flex h-full flex-1 flex-col gap-2 p-2 pt-0">\</div>
}
