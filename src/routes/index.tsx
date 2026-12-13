import { createFileRoute, Link } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  staticData: {
    title: "Home",
  },
  component: Index,
})

function Index() {
  return (
    <div className="p-2">
      <h3>Welcome Home!</h3>
      <Link to="/items/mobile">Mobile items</Link>
    </div>
  )
}
