import { cn } from "@/lib/utils"

type ImagePlaceholderProps = {
  label?: string
  className?: string
  aspectClassName?: string
}

export function ImagePlaceholder({
  label = "Image placeholder",
  className,
  aspectClassName = "aspect-video",
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-center rounded-xl border border-border bg-secondary",
        aspectClassName,
        className
      )}
    >
      <span className="font-sans text-sm text-ink-muted">{label}</span>
    </div>
  )
}
