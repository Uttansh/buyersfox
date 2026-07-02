import { ContentCard } from "./content-card"
import { SectionLayout } from "./section-layout"

const services = [
  {
    title: "Buyers Agency",
    subtitle: "Secure It Properly. Don't Overpay.",
    description:
      "Finding the right property is only half the job. We handle negotiation, due diligence, and contract support.",
    bullets: [
      "Offer strategy",
      "Agent negotiation",
      "Price positioning",
      "Due diligence coordination",
      "Contract support",
    ],
    closing: "Structured negotiation backed by data and experience.",
  },
  {
    title: "Portfolio Strategy & Planning",
    subtitle: "A guess isn't a plan.",
    description:
      "We break down your income, borrowing power, buffers, and sequencing — then build a clear pathway forward.",
    closing: "A strategy that fits your life and grows over time.",
  },
  {
    title: "End-to-End Support",
    subtitle: "We coordinate everything around the deal.",
    description:
      "Trusted specialists who understand portfolio building — not just single transactions.",
    bullets: [
      "Mortgage brokers",
      "Conveyancers",
      "Building & pest inspectors",
      "Accountants and structuring specialists",
    ],
    closing: "You stay focused on the strategy. We handle the moving parts.",
  },
] as const

export function ServicesSection() {
  return (
    <section id="services" className="section-pad">
      <SectionLayout
        title="Our services."
        description="Support from first property to a portfolio that works as hard as you do."
      >
        <div className="space-y-4">
          {services.map((service, index) => (
            <ContentCard key={service.title}>
              <p className="font-sans text-xs font-medium uppercase tracking-widest text-ink-muted">
                0{index + 1}
              </p>
              <h3 className="mt-2 font-sans text-base font-medium uppercase text-foreground sm:text-lg">
                {service.title}
              </h3>
              <p className="mt-2 font-sans text-base font-medium text-foreground">
                {service.subtitle}
              </p>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink-muted">
                {service.description}
              </p>
              {"bullets" in service && service.bullets ? (
                <ul className="mt-2 list-inside list-disc space-y-1 font-sans text-base leading-relaxed text-ink-muted">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-4 font-sans text-base leading-relaxed text-ink-muted">
                {service.closing}
              </p>
            </ContentCard>
          ))}
        </div>
      </SectionLayout>
    </section>
  )
}
