import { Navbar } from "@/components/navbar/navbar"
import { Toaster } from "@/components/ui/toast"
import { createRootRoute, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"

const RootLayout = () => (
  <>
    <Navbar />
    <Outlet />
    <Toaster />
    <TanStackRouterDevtools />
  </>
)

export const Route = createRootRoute({ component: RootLayout })
