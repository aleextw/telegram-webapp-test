import { useLocation, useNavigate } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const isIndexPage = location.pathname === "/"

  return (
    <header className="h-16">
      <nav className="flex h-full items-center px-6">
        {!isIndexPage && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate({ to: ".." })}
          >
            <ArrowLeft className="size-8" />
          </Button>
        )}
      </nav>
    </header>
  )
}
