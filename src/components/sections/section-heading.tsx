import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "mb-12 sm:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-ink-muted">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-5xl font-normal leading-[1.1] tracking-tight text-foreground sm:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink-muted">
          {description}
        </p>
      ) : null}
    </header>
  )
}
