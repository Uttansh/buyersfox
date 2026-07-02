import Link from "next/link"

import { cn } from "@/lib/utils"

type CtaButtonProps = {
  href: string
  children: React.ReactNode
  variant?: "primary" | "outline" | "outline-light" | "hero" | "hero-outline"
  className?: string
  external?: boolean
}

const baseStyles =
  "inline-flex h-11 items-center justify-center border-2 border-foreground px-6 font-sans text-sm font-semibold uppercase tracking-widest transition-colors duration-200"

const variants = {
  primary: "bg-foreground text-paper hover:bg-paper hover:text-foreground",
  outline: "bg-transparent text-foreground hover:bg-foreground hover:text-paper",
  "outline-light":
    "bg-transparent text-foreground hover:bg-foreground hover:text-paper",
  hero: "border-white bg-white text-foreground hover:bg-transparent hover:text-white",
  "hero-outline":
    "border-white bg-transparent text-white hover:bg-white hover:text-foreground",
}

export function CtaButton({
  href,
  children,
  variant = "primary",
  className,
  external,
}: CtaButtonProps) {
  const styles = cn(baseStyles, variants[variant], className)

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  )
}
