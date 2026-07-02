import { cn } from "@/lib/utils"

type ContentCardProps = {
  children: React.ReactNode
  className?: string
}

export function ContentCard({ children, className }: ContentCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-white px-5 py-4 sm:px-6 sm:py-5",
        className
      )}
    >
      {children}
    </div>
  )
}
