const stats = [
  { value: "$100M+", label: "In property acquired for clients" },
  { value: "500+", label: "Investment properties secured for everyday Aussies" },
  { value: "10+", label: "Years of Australian market experience" },
] as const

const description =
  "BuyersFox helps everyday Australians acquire investment property through structure, discipline, and long-term portfolio strategy, not speculation. With a buyer's advocate working exclusively for you, every purchase is backed by due diligence, negotiation expertise, and a clear plan for building wealth."

export function StatsSection() {
  return (
    <section className="section-pad">
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <h2 className="max-w-md font-heading text-5xl font-normal leading-[1.1] tracking-tight text-foreground sm:text-6xl">
            What we have achieved.
          </h2>
        </div>

        <div className="flex flex-col gap-12 lg:col-span-3 lg:pl-20 xl:pl-28">
          <p className="max-w-2xl font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
            {description}
          </p>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8 mt-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-sans text-4xl font-semibold text-foreground sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 font-sans text-sm leading-snug text-ink-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
