import { ContentCard } from "./content-card"
import { SectionLayout } from "./section-layout"

const trustItems = [
  { label: "Licensed buyer's advocate", detail: "Working exclusively for you" },
  { label: "12+ years experience", detail: "Across Australian markets" },
  { label: "$180M+ acquired", detail: "For clients nationwide" },
  { label: "Strategy-first approach", detail: "Structure before purchase" },
] as const

export function TrustBarSection() {
  return (
    <section className="section-pad">
      <SectionLayout
        reverse
        title="Why investors trust us."
        description="A buyer's advocate working exclusively for you — with the experience and discipline to back every recommendation."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {trustItems.map((item) => (
            <ContentCard key={item.label} className="h-full">
              <p className="font-sans text-base font-medium text-foreground sm:text-lg">
                {item.label}
              </p>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink-muted">
                {item.detail}
              </p>
            </ContentCard>
          ))}
        </div>
      </SectionLayout>
    </section>
  )
}
