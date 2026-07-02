import Link from "next/link"

import { SiteContainer } from "@/components/site-container"

import { SectionLayout } from "./section-layout"

const footerLinks = {
  company: [
    { label: "About", href: "/about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Jake's Story", href: "#jakes-story" },
    { label: "Podcast", href: "#podcast" },
    { label: "FAQ", href: "#faq" },
  ],
} as const

export function FooterSection() {
  return (
    <footer className="bg-neutral-100 section-pad">
      <SiteContainer>
      <SectionLayout
        title="BuyersFox"
        description="Helping everyday Australians build property portfolios with structure, discipline, and long-term wealth strategy."
        contentClassName="space-y-10"
      >
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="font-sans text-sm font-medium text-foreground">
              Company
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-base text-ink-muted hover:text-foreground hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-sm font-medium text-foreground">
              Resources
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-base text-ink-muted hover:text-foreground hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="font-sans text-sm text-ink-muted">
          &copy; {new Date().getFullYear()} BuyersFox. All rights reserved.
        </p>
      </SectionLayout>
      </SiteContainer>
    </footer>
  )
}
