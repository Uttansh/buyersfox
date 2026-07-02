import Image from "next/image"

import { ContentCard } from "./content-card"

const testimonials = [
  {
    quote: "$100K/year income, $450K equity with 3 properties.",
    name: "Jeremy",
    location: "Small Business Owner",
    image: {
      src: "/client1.png",
      alt: "Jeremy, BuyersFox client",
      width: 3456,
      height: 2168,
    },
  },
  {
    quote: "$150K/year income, $1M equity with 5 properties.",
    name: "Tim",
    location: "Operations Manager",
    image: {
      src: "/client2.png",
      alt: "Tim, BuyersFox client",
      width: 3456,
      height: 2086,
    },
  },
  {
    quote:
      "I was paralysed by information overload. BuyersFox gave me a framework I could actually follow and trust.",
    name: "Priya N.",
    location: "Perth, WA",
    image: {
      src: "/client3.png",
      alt: "Priya N., BuyersFox client",
      width: 3456,
      height: 2086,
    },
  },
] as const

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number]
}) {
  return (
    <ContentCard className="h-full overflow-hidden p-0">
      <Image
        src={testimonial.image.src}
        alt={testimonial.image.alt}
        width={testimonial.image.width}
        height={testimonial.image.height}
        className="aspect-video w-full border-b border-border object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <div className="px-5 py-4 sm:px-6 sm:py-5">
        <blockquote className="font-sans text-base leading-relaxed text-foreground sm:text-lg">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-4">
          <p className="font-sans text-base font-medium text-foreground">
            {testimonial.name}
          </p>
          <p className="mt-1 font-sans text-sm text-ink-muted">
            {testimonial.location}
          </p>
        </figcaption>
      </div>
    </ContentCard>
  )
}

export function TestimonialsSection() {
  return (
    <section className="section-pad">
      <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
        <div>
          <h2 className="max-w-md font-heading text-5xl font-normal leading-[1.1] tracking-tight text-foreground sm:text-6xl">
            We show you what you&apos;re capable of.
          </h2>
          <div className="mt-6 max-w-md space-y-4 font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
            <p>
              We&apos;ve secured over 500+ properties for everyday Aussies from tradies and PAYG workers toab business owners. First-timers, 2–3 property investors, and portfolios of 5+. People ready to build properly.
            </p>
          </div>
        </div>

        <TestimonialCard testimonial={testimonials[0]} />

        <TestimonialCard testimonial={testimonials[1]} />

        <TestimonialCard testimonial={testimonials[2]} />
      </div>
    </section>
  )
}
