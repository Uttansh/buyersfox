import Image from "next/image"

import { CtaButton } from "@/components/ui/cta-button"

import { ContentCard } from "./content-card"
import { SectionLayout } from "./section-layout"

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@JakeyMcGregorProperty"

const episodes = [
  {
    title: "How I went from 0 to 3 properties... before building 15",
    duration: "53 min",
    href: "https://www.youtube.com/watch?v=1An7PdBSHkA",
  },
  {
    title: "How a 28 Year Old Plumber Built a $1M+ Portfolio",
    duration: "34 min",
    href: "https://www.youtube.com/watch?v=lxpeonUdbWE",
  },
  {
    title: "This 21 Year Old Investor has 2 Properties & $300K Equity",
    duration: "51 min",
    href: "https://www.youtube.com/watch?v=xUgW-7898pE&t=299s",
  },
] as const

export function PodcastSection() {
  return (
    <section id="podcast" className="section-pad">
      <SectionLayout
        title="The podcast."
        description="Weekly conversations on building wealth through property — no fluff, no sales pitches."
      >
        <Image
          src="/podcast.png"
          alt="BuyersFox podcast cover art"
          width={3442}
          height={1914}
          className="mb-8 w-full rounded-xl border border-border"
          sizes="(max-width: 1024px) 100vw, 60vw"
        />

        <div className="space-y-4">
          {episodes.map((episode) => (
            <a
              key={episode.title}
              href={episode.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-opacity hover:opacity-80"
            >
              <ContentCard>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-sans text-base font-medium text-foreground sm:text-lg">
                    {episode.title}
                  </p>
                  <span className="shrink-0 font-sans text-sm text-ink-muted">
                    {episode.duration}
                  </span>
                </div>
              </ContentCard>
            </a>
          ))}
        </div>

        <CtaButton href={YOUTUBE_CHANNEL_URL} external className="mt-8">
          Listen on YouTube
        </CtaButton>
      </SectionLayout>
    </section>
  )
}
