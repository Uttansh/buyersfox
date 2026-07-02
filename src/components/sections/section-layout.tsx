import { cn } from "@/lib/utils"

type SectionLayoutProps = {
  title: React.ReactNode
  description?: React.ReactNode
  children: React.ReactNode
  className?: string
  contentClassName?: string
  textClassName?: string
  reverse?: boolean
}

export function SectionLayout({
  title,
  description,
  children,
  className,
  contentClassName,
  textClassName,
  reverse = false,
}: SectionLayoutProps) {
  return (
    <div className={cn("grid gap-12 lg:grid-cols-5 lg:items-start lg:gap-16", className)}>
      <div
        className={cn(
          "lg:col-span-2 lg:row-start-1",
          reverse ? "lg:col-start-4" : "lg:col-start-1",
          textClassName
        )}
      >
        <h2 className="max-w-md font-heading text-5xl font-normal leading-[1.1] tracking-tight text-foreground sm:text-6xl">
          {title}
        </h2>
        {description ? (
          <div className="mt-6 max-w-md space-y-4 font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
            {description}
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          "lg:col-span-3 lg:row-start-1",
          reverse
            ? "lg:col-start-1 lg:pr-20 xl:pr-28"
            : "lg:col-start-3 lg:pl-20 xl:pl-28",
          contentClassName
        )}
      >
        {children}
      </div>
    </div>
  )
}
