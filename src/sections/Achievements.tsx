import type { LucideIcon } from 'lucide-react'
import { Award, Shield, Star, TrendingUp, Users } from 'lucide-react'
import { achievements, type Achievement } from '@/data'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/common/Reveal'
import { Card } from '@/components/ui/card'

const iconMap: Record<Achievement['icon'], LucideIcon> = {
  award: Award,
  'trending-up': TrendingUp,
  star: Star,
  'shield-check': Shield,
  users: Users,
}

export function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition and measurable impact"
          description="Milestones from performance reviews and shipped work — not just job titles."
        />

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => {
            const Icon = iconMap[achievement.icon]
            return (
              <RevealItem key={achievement.id}>
                <Card className="h-full p-6 transition-colors hover:border-border-hover">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      {achievement.year}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-foreground">
                    {achievement.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {achievement.description}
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
