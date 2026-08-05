import { GraduationCap, Briefcase, Globe2 } from 'lucide-react'
import { education, profile } from '@/data'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from '@/components/common/Reveal'
import { Card } from '@/components/ui/card'

const facts = [
  {
    icon: Briefcase,
    label: 'Current role',
    value: 'Associate Staff Engineer, Nagarro',
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: `${education.degree.split(',')[0]}, ${education.institution}`,
  },
  {
    icon: Globe2,
    label: 'Availability',
    value: profile.availability,
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Frontend engineering, taken seriously"
          description="A closer look at how I work and what I bring to a team."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3" y={16}>
            <Card className="glass h-full p-8 sm:p-10">
              <p className="text-balance text-lg leading-relaxed text-foreground/90 sm:text-xl">
                {profile.summary}
              </p>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                I've spent my career on the frontend of systems that can't
                afford to break — government platforms, retail checkouts,
                fintech loan flows, and NHS-validated healthcare tooling. That
                means caring as much about RBAC and Core Web Vitals as I do
                about pixel-accurate UI, and treating design systems as
                infrastructure, not decoration.
              </p>
            </Card>
          </Reveal>

          <RevealGroup className="flex flex-col gap-4 lg:col-span-2">
            {facts.map((fact) => (
              <RevealItem key={fact.label}>
                <Card className="flex items-start gap-4 p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <fact.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">
                      {fact.value}
                    </p>
                  </div>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  )
}
