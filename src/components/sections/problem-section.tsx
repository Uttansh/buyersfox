import { ContentCard } from "./content-card"
import { SectionLayout } from "./section-layout"

const problems = [
  {
    title: "Buying with emotion, not data",
    description:
      "Falling in love with a property before understanding yield, growth potential, or how it fits your portfolio.",
  },
  {
    title: "No long-term strategy",
    description:
      "Acquiring properties one at a time without a roadmap for equity, cash flow, or your next move.",
  },
  {
    title: "Conflicting advice",
    description:
      "Agents, mates, and social media all pulling you in different directions — with none of them accountable to your outcome.",
  },
  {
    title: "Analysis paralysis",
    description:
      "So much information that you never pull the trigger, or you rush in without proper due diligence.",
  },
] as const

export function ProblemSection() {
  return (
    <section id="problem" className="section-pad">
      <SectionLayout
        title="The problem."
        description="Most investors don't fail because property is a bad asset. They fail because they never had a system."
      >
        <div className="space-y-4">
          {problems.map((problem) => (
            <ContentCard key={problem.title}>
              <h3 className="font-sans text-base font-medium text-foreground sm:text-lg">
                {problem.title}
              </h3>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink-muted">
                {problem.description}
              </p>
            </ContentCard>
          ))}
        </div>
      </SectionLayout>
    </section>
  )
}
