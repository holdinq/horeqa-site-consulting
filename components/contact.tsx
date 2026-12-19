"use client"

import { Mail, Phone, CheckCircle2 } from "lucide-react"
import { useTRN } from "@/contexts/LanguageContext"

const CONTACT_EMAIL = "info@horeqa.com"
const CONTACT_PHONE = "+34930000000"

export function Contact() {
  const TRN = useTRN()

  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-b from-white via-primary-light/5 to-white py-16 md:py-20">
      {/* Background decorations */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-gradient-to-l from-primary/10 to-accent/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl">
          {/* Left column */}
          <div>
            <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary">
              {TRN("contact.eyebrow", "Contact")}
            </div>
            <h2 className="mt-6 text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              {TRN("contact.title", "Let's talk about your technology needs.")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {TRN(
                "contact.description",
                "Whether you are planning a new technology rollout, need help with existing integrations, or want an independent assessment of your tech stack, we are here to help."
              )}
            </p>

            {/* Contact info cards */}
            <div className="mt-10 space-y-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-center gap-4 rounded-xl border border-border bg-white p-4 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{TRN("contact.emailLabel", "Email us")}</p>
                  <p className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${CONTACT_PHONE}`}
                className="group flex items-center gap-4 rounded-xl border border-border bg-white p-4 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-500">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{TRN("contact.phoneLabel", "Call us")}</p>
                  <p className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">{CONTACT_PHONE}</p>
                </div>
              </a>
            </div>

            {/* Trust badge */}
            <div className="mt-10 rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">{TRN("contact.guaranteeTitle", "Fast response guarantee")}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {TRN("contact.guaranteeText", "We typically respond within 24 hours. For urgent inquiries, please call us directly.")}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
