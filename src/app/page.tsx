import {
  CtaSection,
  FaqSection,
  FooterSection,
  HeroSection,
  JakesStorySection,
  NewsletterSection,
  PodcastSection,
  RoadmapSection,
  SectionBubble,
  ServicesSection,
  StatsSection,
  TestimonialsSection,
  TrustpilotSection,
  TrustBarSection,
  UrgencySection,
} from "@/components/sections"

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <HeroSection />

      <main className="flex flex-col">
          <SectionBubble>
            <StatsSection />
          </SectionBubble>

          <SectionBubble id="urgency" className="bg-gray-50">
            <UrgencySection />
          </SectionBubble>

          {/* <SectionBubble>
            <TrustBarSection />
          </SectionBubble> */}

          

          

          <SectionBubble id="roadmap">
            <RoadmapSection />
          </SectionBubble>

          <SectionBubble id="trustpilot" className="bg-gray-50">
            <TrustpilotSection />
          </SectionBubble>

          <SectionBubble id="testimonials">
            <TestimonialsSection />
          </SectionBubble>

          <SectionBubble id="services">
            <ServicesSection />
          </SectionBubble>

          <SectionBubble id="jakes-story">
            <JakesStorySection />
          </SectionBubble>

          <SectionBubble id="podcast">
            <PodcastSection />
          </SectionBubble>

          <SectionBubble>
            <CtaSection />
          </SectionBubble>

          <SectionBubble id="faq">
            <FaqSection />
          </SectionBubble>

      </main>

      {/* <NewsletterSection /> */}

      <FooterSection />
    </div>
  )
}
