import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export type CreateButtonProps = {
  onClick: () => void
}

export function CreateButton({ onClick }: CreateButtonProps) {
  return (
    <Button
      className="fixed right-8 bottom-8 z-50 h-16 w-16 rounded-full border border-white/20 bg-white/10 px-5 shadow-lg backdrop-blur-lg"
      onClick={onClick}
    >
      <Plus className="dark:text-primaryd size-5 text-primary" />
    </Button>
  )
}
