import Image from "next/image"

export function JakesStorySection() {
  return (
    <section className="section-pad">
      <div className="grid gap-12 lg:grid-cols-5 lg:items-start lg:gap-16">
        <div className="lg:col-span-2 lg:col-start-1 lg:pr-10 xl:pr-16">
          <Image
            src="/jake.png"
            alt="Jake McGregor, founder of BuyersFox"
            width={1114}
            height={1114}
            className="w-full rounded-xl border border-border"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>

        <div className="lg:col-span-3 lg:col-start-3 lg:pl-20 xl:pl-28">
          <h2 className="font-heading text-5xl font-normal leading-[1.1] tracking-tight text-foreground sm:text-6xl">
            About Jake McGregor.
          </h2>
          <p className="mt-6 max-w-md font-sans text-base font-medium leading-relaxed text-foreground sm:text-lg">
            Apprentice plumber to 15x Property investor by 27.
          </p>

          <blockquote className="mt-8 border-l-2 border-border pl-5 font-sans text-base italic leading-relaxed text-foreground sm:text-lg">
            &ldquo;If a bloke digging holes six days a week can build real wealth
            through property, anyone willing to learn and stick to a plan can
            too.&rdquo;
          </blockquote>

          <div className="mt-8 max-w-2xl space-y-5 font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
            <p>
              All I knew from about 16 was that I wanted to get into property.
            </p>
            <p>
              I was on about six bucks an hour as an apprentice. Nothing fancy.
              Just working, saving, and trying to figure it out.
            </p>
            <p>
              I scraped together a deposit and bought my first place at 19.
            </p>
            <p>
              I was a simple tradie. I didn&apos;t grow up knowing this stuff. If
              anything, I just got street smart from making mistakes, getting my
              hands dirty, and learning the hard way. Some decisions cost me.
              Some nearly stalled me. But with the right guidance and a better
              approach, I started understanding how to build properly.
            </p>
            <p>
              Since leaving trades, I have sourced over 500+ deals for clients
              helping them do exactly what I have done.
            </p>
            <p>
              I&apos;m not special. If a bloke digging holes six days a week can
              build real wealth through property, anyone willing to learn and
              stick to a plan can too.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
