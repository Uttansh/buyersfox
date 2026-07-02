import { SiteContainer } from "@/components/site-container"
import { cn } from "@/lib/utils"

type SectionBubbleProps = {
  children: React.ReactNode
  className?: string
  id?: string
}

export function SectionBubble({ children, className, id }: SectionBubbleProps) {
  return (
    <section id={id} className={cn("w-full", className)}>
      <SiteContainer>{children}</SiteContainer>
    </section>
  )
}
