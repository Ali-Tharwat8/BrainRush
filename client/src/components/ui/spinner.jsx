import { Loader2Icon } from "lucide-react"
import { cn } from "@/lib/utils"

function Spinner({
  className,
  ...props
}) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      // UPGRADE: Defaults to Primary Color (Neon)
      className={cn("size-4 animate-spin text-primary", className)}
      {...props} />
  );
}

export { Spinner }