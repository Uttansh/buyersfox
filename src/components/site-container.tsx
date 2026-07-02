import { cn } from "@/lib/utils"

type SiteContainerProps = {
  children: React.ReactNode
  className?: string
}

export function SiteContainer({ children, className }: SiteContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-8xl px-6 sm:px-10", className)}>
      {children}
    </div>
  )
}
