"use client"

import { Menu, X } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

import { SiteContainer } from "@/components/site-container"
import { cn } from "@/lib/utils"

const navLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
] as const

const socialLinks = [
  {
    title: "TikTok",
    href: "https://tiktok.com",
    icon: TikTokIcon,
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/jakeymcgregorproperty/",
    icon: InstagramIcon,
  },
  {
    title: "YouTube",
    href: "https://www.youtube.com/@JakeyMcGregorProperty",
    icon: YouTubeIcon,
  },
] as const

type MainNavProps = {
  variant?: "hero" | "default"
}

function useMobileMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return {
    open,
    close: () => setOpen(false),
    toggle: () => setOpen((current) => !current),
  }
}

type MobileMenuProps = {
  open: boolean
  onClose: () => void
  theme: "hero" | "default"
}

function MobileMenu({ open, onClose, theme }: MobileMenuProps) {
  if (!open) return null

  const isHero = theme === "hero"

  return (
    <>
      <button
        type="button"
        className={cn(
          "fixed inset-0 z-40 sm:hidden",
          isHero ? "bg-black/60" : "bg-black/40"
        )}
        onClick={onClose}
        aria-label="Close menu"
      />
      <div
        className={cn(
          "absolute inset-x-0 top-full z-50 border-t px-6 py-8 backdrop-blur-sm sm:hidden",
          isHero
            ? "border-white/20 bg-black/90 text-white"
            : "border-border bg-background text-foreground"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <ul
          className={cn(
            "flex flex-col gap-6 font-sans",
            isHero ? "text-lg" : "text-sm uppercase tracking-widest"
          )}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onClose}
                className={cn(
                  "block transition-opacity hover:opacity-70",
                  !isHero && "hover:underline"
                )}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center gap-5">
          {socialLinks.map((social) => (
            <a
              key={social.title}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.title}
              className="transition-opacity hover:opacity-70"
            >
              <social.icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </>
  )
}

function MobileMenuButton({
  open,
  onClick,
  className,
}: {
  open: boolean
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className={cn("transition-opacity hover:opacity-70", className)}
    >
      {open ? <X className="size-6" /> : <Menu className="size-6" />}
    </button>
  )
}

export function MainNav({ variant = "default" }: MainNavProps) {
  const isHero = variant === "hero"
  const mobileMenu = useMobileMenu()

  if (isHero) {
    return (
      <header
        className={cn(
          "relative w-full py-4 sm:py-6",
          mobileMenu.open && "z-[60]"
        )}
      >
        <SiteContainer className="relative">
          <nav className="relative flex items-center font-sans text-base text-white">
            <div className="flex flex-1 sm:hidden">
              <MobileMenuButton
                open={mobileMenu.open}
                onClick={mobileMenu.toggle}
              />
            </div>

            <ul className="hidden flex-1 gap-8 sm:flex sm:gap-10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-opacity hover:opacity-70"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 font-heading text-2xl font-normal sm:text-3xl"
            >
              BuyersFox
            </Link>

            <div className="flex flex-1 items-center justify-end gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.title}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.title}
                  className="transition-opacity hover:opacity-70"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </nav>

          <MobileMenu
            open={mobileMenu.open}
            onClose={mobileMenu.close}
            theme="hero"
          />
        </SiteContainer>
      </header>
    )
  }

  const today = new Intl.DateTimeFormat("en-AU", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date())

  return (
    <header className={cn("relative pb-10 pt-6 sm:pb-14 sm:pt-10", mobileMenu.open && "z-[60]")}>
      <p className="text-center font-sans text-xs uppercase tracking-[0.2em] text-ink-muted">
        {today} · Property · Australia
      </p>

      <div className="mt-8 text-center">
        <Link href="/">
          <h1 className="font-heading text-5xl font-black tracking-tight text-foreground sm:text-6xl">
            BuyersFox
          </h1>
        </Link>
        <p className="mt-3 font-heading text-lg italic text-ink-muted">
          The Property Portfolio Gazette
        </p>
      </div>

      <nav className="relative mt-10 flex items-center justify-between border-t border-border pt-6 font-sans text-sm uppercase tracking-widest">
        <div className="sm:hidden">
          <MobileMenuButton
            open={mobileMenu.open}
            onClick={mobileMenu.toggle}
            className="text-foreground"
          />
        </div>

        <ul className="hidden gap-8 sm:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-foreground transition-colors hover:underline"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 sm:flex">
          {socialLinks.map((social) => (
            <a
              key={social.title}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.title}
              className="text-foreground transition-opacity hover:opacity-50"
            >
              <social.icon className="size-4" />
            </a>
          ))}
        </div>

        <MobileMenu
          open={mobileMenu.open}
          onClose={mobileMenu.close}
          theme="default"
        />
      </nav>
    </header>
  )
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon
        points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
        fill="white"
      />
    </svg>
  )
}
