import Image from "next/image"

import { MainNav } from "@/components/main-nav"
import { SiteContainer } from "@/components/site-container"
import { CtaButton } from "@/components/ui/cta-button"

export function HeroSection() {
  return (
    <section className="relative h-svh w-full overflow-hidden">
      <Image
        src="/realestate4.png"
        alt="Luxury coastal property terrace overlooking the ocean"
        fill
        priority
        className="object-cover object-[50%_18%]"
        sizes="100vw"
      />

      <div className="pointer-events-none absolute inset-0 bg-black/5" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] lg:h-[42%]"
        style={{
          background:
            "linear-gradient(to top, rgb(255 255 255) 0%, rgb(255 255 255 / 0.92) 18%, rgb(255 255 255 / 0.65) 42%, rgb(255 255 255 / 0.28) 68%, transparent 100%)",
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <MainNav variant="hero" />

        <SiteContainer className="flex flex-1 flex-col items-center justify-center pb-32 text-center sm:pb-36 -translate-y-50 lg:-translate-y-40 lg:pb-44">
          <h1 className="max-w-3xl font-heading text-[1.75rem] font-normal leading-[1.15] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-5xl sm:leading-[1.2] lg:text-6xl">
            Build wealth through property with clarity and structure.
          </h1>

          <div className="mt-5 flex w-full max-w-xs flex-col gap-3 sm:mt-8 sm:max-w-none sm:w-auto sm:flex-row sm:gap-4">
            <CtaButton href="/contact" variant="hero" className="w-full sm:w-auto">
              Book a free discovery call
            </CtaButton>
            <CtaButton href="#services" variant="hero-outline" className="w-full sm:w-auto">
              View our approach
            </CtaButton>
          </div>
        </SiteContainer>
      </div>
    </section>
  )
}
