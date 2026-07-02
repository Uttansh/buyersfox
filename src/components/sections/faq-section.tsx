import { SectionLayout } from "./section-layout"

const faqs = [
  {
    question: "Who is BuyersFox for?",
    answer:
      "Everyday Australians who want to build wealth through investment property — whether you're buying your first investment or adding to an existing portfolio. We work with clients who value strategy over speculation.",
  },
  {
    question: "How is a buyer's agent different from a selling agent?",
    answer:
      "A selling agent works for the vendor and is paid to get the highest price. We work exclusively for you as the buyer — our job is to find the right property at the right price and negotiate on your behalf.",
  },
  {
    question: "Do you only work in certain cities?",
    answer:
      "We operate nationally across Australia's major investment markets, including Brisbane, Melbourne, Perth, Adelaide, and regional growth corridors. Strategy determines location, not the other way around.",
  },
  {
    question: "What does the process look like?",
    answer:
      "It starts with a strategy call to understand your goals and financial position. From there, we build your portfolio roadmap, search and shortlist properties, conduct due diligence, negotiate, and support you through settlement.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Our fees are transparent and discussed upfront during your initial consultation. Many clients find the purchase price savings alone offset the cost of our service.",
  },
] as const

export function FaqSection() {
  return (
    <section id="faq" className="section-pad">
      <SectionLayout
        title="Frequently Asked Questions."
        description="If there are questions you want to ask, we will answer all of them."
      >
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border bg-white px-5 py-4 open:border-blue-600 sm:px-6 sm:py-5"
            >
              <summary className="cursor-pointer list-none font-sans text-base font-medium text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="shrink-0 text-xl font-light leading-none text-ink-muted">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </span>
              </summary>
              <p className="mt-4 font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </SectionLayout>
    </section>
  )
}
