import { CtaButton } from "@/components/ui/cta-button"

import { ContentCard } from "./content-card"
import { SectionLayout } from "./section-layout"

const opportunityPoints = [
  {
    title: "10–15 off-market properties",
    description: "Ready right now. No waiting months.",
  },
  {
    title: "Settlement-ready",
    description: "Opportunities prepared for immediate acquisition.",
  },
  {
    title: "$15–20k equity positions",
    description: "In established high-growth corridors.",
  },
  {
    title: "For prepared investors",
    description: "Clients with an active portfolio strategy in place.",
  },
] as const

export function UrgencySection() {
  return (
    <section className="section-pad">
      <SectionLayout
        reverse
        textClassName="lg:flex lg:flex-col lg:justify-center"
        title="Current opportunities."
        description={
          <>
            <p>
              Off-market positions available to qualified investors with an
              active portfolio strategy.
            </p>
            <CtaButton href="/contact" className="mt-8">
              Discuss availability
            </CtaButton>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {opportunityPoints.map((point) => (
            <ContentCard key={point.title} className="h-full">
              <h3 className="font-sans text-base font-medium text-foreground sm:text-lg">
                {point.title}
              </h3>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink-muted">
                {point.description}
              </p>
            </ContentCard>
          ))}
        </div>
      </SectionLayout>
    </section>
  )
}
