import Link from "next/link"

import { ContentCard } from "./content-card"
import { SectionLayout } from "./section-layout"

const TRUSTPILOT_URL = "https://www.trustpilot.com"

const ratingSummary = {
  score: 4.9,
  count: 48,
} as const

const reviews = [
  {
    rating: 5,
    title: "Structured, clear, and no nonsense",
    text: "Jake and the team made the whole process feel manageable. Every recommendation was backed by data and we never felt pushed into a bad deal.",
    name: "Sarah M.",
    date: "March 2026",
  },
  {
    rating: 5,
    title: "Negotiated well below asking",
    text: "They handled negotiation and due diligence end to end. The savings alone covered their fee several times over.",
    name: "David K.",
    date: "February 2026",
  },
  {
    rating: 5,
    title: "Finally had a real plan",
    text: "I went from overthinking every listing to having a clear roadmap. Three properties in and every purchase has fit the strategy.",
    name: "James T.",
    date: "January 2026",
  },
] as const

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className="size-4"
          aria-hidden="true"
        >
          <path
            d="M12 2l2.9 6.26 6.8.6-5.15 4.46 1.55 6.63L12 16.9l-6.1 3.05 1.55-6.63L2.3 8.86l6.8-.6L12 2z"
            fill={index < rating ? "#00b67a" : "#dcdce6"}
          />
        </svg>
      ))}
    </div>
  )
}

function TrustpilotBadge() {
  return (
    <div className="mt-6 flex items-center gap-3">
      <StarRating rating={5} />
      <p className="font-sans text-base text-foreground">
        <span className="font-semibold">{ratingSummary.score.toFixed(1)}</span>
        <span className="text-ink-muted"> · Excellent · </span>
        <span className="text-ink-muted">{ratingSummary.count} reviews</span>
      </p>
    </div>
  )
}

export function TrustpilotSection() {
  return (
    <section className="section-pad">
      {/* <SectionLayout
        title="What our clients say"
        description={
          <>
            <p>
              Real reviews from clients who built their portfolios with
              structure, discipline, and support every step of the way.
            </p>
            <TrustpilotBadge />
            <Link
              href={TRUSTPILOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-sans text-base text-foreground underline underline-offset-4 hover:text-ink-muted"
            >
              Read all reviews on Trustpilot
            </Link>
          </>
        }
      > */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {reviews.map((review) => (
            <ContentCard key={review.name} className="flex h-full flex-col">
              <StarRating rating={review.rating} />
              <h3 className="mt-3 font-sans text-base font-medium text-foreground">
                {review.title}
              </h3>
              <p className="mt-2 flex-1 font-sans text-base leading-relaxed text-ink-muted">
                {review.text}
              </p>
              <div className="mt-4 border-t border-border pt-4">
                <p className="font-sans text-sm font-medium text-foreground">
                  {review.name}
                </p>
                <p className="mt-1 font-sans text-sm text-ink-muted">
                  {review.date}
                </p>
              </div>
            </ContentCard>
          ))}
        </div>
      {/* </SectionLayout> */}
    </section>
  )
}
