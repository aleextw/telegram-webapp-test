import { CheckCircle, Circle, CircleOff, Timer } from "lucide-react"

export const labels = [
  {
    value: "groceries",
    label: "Groceries",
    color: "blue",
  },
  {
    value: "misc",
    label: "Miscellaneous",
    color: "green",
  },
]

export const statuses = [
  {
    value: "not started",
    label: "Not Started",
    icon: Circle,
    color: "red",
  },
  {
    value: "in progress",
    label: "In Progress",
    icon: Timer,
    color: "yellow",
  },
  {
    value: "done",
    label: "Done",
    icon: CheckCircle,
    color: "green",
  },
  {
    value: "cancelled",
    label: "Cancelled",
    icon: CircleOff,
    color: "purple",
  },
]

export const badgeColors: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  green: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
  purple:
    "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
  red: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
  yellow:
    "bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
}
