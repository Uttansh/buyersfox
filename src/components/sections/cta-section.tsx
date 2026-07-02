import Image from "next/image"

import { CtaButton } from "@/components/ui/cta-button"

import { SectionLayout } from "./section-layout"

export function CtaSection() {
  return (
    <section className="section-pad">
      <SectionLayout
        title="Start with a conversation."
        description="A complimentary consultation to understand your goals and whether our approach is the right fit for your portfolio."
      >
        <Image
          src="/conversation.png"
          alt="Consultation with a BuyersFox advisor"
          width={1552}
          height={870}
          className="mb-8 w-full max-w-xl rounded-xl border border-border"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
        <CtaButton href="/contact">Schedule a consultation</CtaButton>
      </SectionLayout>
    </section>
  )
}
