import { Spinner } from "@/components/ui/spinner"

export default function LoadingSpinner() {
  return (
    <div className="flex h-[calc(100vh-7rem)] w-full items-center justify-center">
      <Spinner className="size-12" />
    </div>
  )
}
