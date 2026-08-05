import type { LucideIcon } from 'lucide-react'
import {
  Component,
  Gauge,
  LayoutTemplate,
  Network,
  Shield,
  UsersRound,
} from 'lucide-react'
import { services, type Service } from '@/data'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/common/Reveal'
import { Card } from '@/components/ui/card'

const iconMap: Record<Service['icon'], LucideIcon> = {
  network: Network,
  component: Component,
  gauge: Gauge,
  shield: Shield,
  'layout-template': LayoutTemplate,
  'users-round': UsersRound,
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="What I Bring"
          title="Where I add the most value on a team"
          description="Focus areas from seven years of enterprise frontend delivery."
        />

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon]
            return (
              <RevealItem key={service.id}>
                <Card className="group h-full p-6 transition-all hover:border-accent/30 hover:bg-surface-hover/60">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </Card>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
