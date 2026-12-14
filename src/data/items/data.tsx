import {
  CheckCircle,
  Circle,
  CircleOff,
  Timer,
  type LucideIcon,
} from "lucide-react"
import type { ComponentProps } from "react"

const statusIcons: Record<string, LucideIcon> = {
  circle: Circle,
  timer: Timer,
  "check-circle": CheckCircle,
  "circle-off": CircleOff,
}

export function StatusIcon({
  name,
  ...props
}: { name: string } & ComponentProps<LucideIcon>) {
  const Icon = statusIcons[name] ?? Circle

  return <Icon className="size-4" {...props} />
}

export const badgeColors: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  green: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
  purple:
    "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
  red: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
  yellow:
    "bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
}
