import {
  useLocation,
  useNavigate,
  useRouterState,
} from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const isIndexPage = location.pathname === "/"

  const matches = useRouterState({
    select: (state) => state.matches,
  })

  const title = matches.at(-1)?.staticData.title ?? "My App"

  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center p-4">
      <div className="justify-self-start">
        {!isIndexPage && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate({ to: ".." })}
          >
            <ArrowLeft className="size-8" />
          </Button>
        )}
      </div>

      <h1 className="text-lg font-semibold">{title}</h1>

      <div />
    </header>
  )
}
