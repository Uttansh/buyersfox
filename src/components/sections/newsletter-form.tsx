"use client"

import { type FormEvent, useState } from "react"

import { cn } from "@/lib/utils"

const buttonStyles =
  "inline-flex h-11 shrink-0 items-center justify-center border-2 border-foreground bg-foreground px-6 font-sans text-sm font-semibold uppercase tracking-widest text-paper transition-colors duration-200 hover:bg-paper hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("success")
  }

  if (status === "success") {
    return (
      <p className="font-sans text-base leading-relaxed text-foreground sm:text-lg">
        You&apos;re on the list. Watch your inbox for property insights from
        Jake and the BuyersFox team.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Your email address"
          className={cn(
            "h-11 min-w-0 flex-1 border-2 border-foreground bg-white px-4 font-sans text-base text-foreground",
            "placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2"
          )}
        />
        <button type="submit" className={buttonStyles}>
          Subscribe
        </button>
      </div>
      <p className="font-sans text-sm text-ink-muted">
        No spam. Unsubscribe anytime.
      </p>
    </form>
  )
}
