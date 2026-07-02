import { SiteContainer } from "@/components/site-container"

import { NewsletterForm } from "./newsletter-form"
import { SectionLayout } from "./section-layout"

export function NewsletterSection() {
  return (
    <section id="newsletter" className="bg-neutral-100 section-pad">
      <SiteContainer>
        <SectionLayout
          title="Get property insights in your inbox."
          description="Weekly tips on building wealth through property — market updates, portfolio strategy, and lessons from real client journeys."
        >
          <NewsletterForm />
        </SectionLayout>
      </SiteContainer>
    </section>
  )
}
