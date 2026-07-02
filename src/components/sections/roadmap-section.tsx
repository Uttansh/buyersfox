import { ContentCard } from "./content-card"
import { SectionLayout } from "./section-layout"

const steps = [
  {
    title: "Book a free discovery call 📞",
    description:
      "We look at your income, borrowing power, and buffers properly — so you know what you're actually capable of.",
  },
  {
    title: "Design Your Investment Roadmap 📍",
    description:
      "We map your next move — not just \"buy one and see.\" Each property should build equity and momentum.",
  },
  {
    title: "Source & Secure ✊🏻",
    description:
      "We source under-market opportunities that fit your strategy — not your ego.",
  },
] as const

export function RoadmapSection() {
  return (
    <section id="roadmap" className="section-pad">
      <SectionLayout
        title="Working with us is no fuss."
        description="From first call to securing the right property."
      >
        <div className="space-y-4">
          {steps.map((step, index) => (
            <ContentCard key={step.title}>
              <p className="font-sans text-xs font-medium uppercase tracking-widest text-ink-muted">
                0{index + 1}
              </p>
              <h3 className="mt-2 font-sans text-base font-medium text-foreground sm:text-lg">
                {step.title}
              </h3>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </ContentCard>
          ))}
        </div>
      </SectionLayout>
    </section>
  )
}
