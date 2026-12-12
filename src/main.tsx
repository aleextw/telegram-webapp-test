import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider, createRouter } from "@tanstack/react-router"

import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
// Import the generated route tree
import { routeTree } from "./routeTree.gen"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

// Create a new router instance
const router = createRouter({ routeTree, basepath: "/telegram-webapp-test" })

const queryClient = new QueryClient()

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>
)
