import { Lock, TrendingUp } from 'lucide-react'
import { projects } from '@/data'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { RevealGroup, RevealItem } from '@/components/common/Reveal'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Client work, in detail"
          description="These are confidential enterprise engagements delivered under NDA — presented as case studies rather than public repos, with real scope and measured impact."
        />

        <RevealGroup className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <RevealItem key={project.id}>
              <Card className="group flex h-full flex-col transition-colors hover:border-border-hover">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Badge variant="accent" className="mb-3">
                        {project.category}
                      </Badge>
                      <CardTitle>{project.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {project.client} · {project.period}
                      </CardDescription>
                    </div>
                    {project.confidential && (
                      <span
                        title="Confidential client engagement — no public demo or repo"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground"
                      >
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-5">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="flex flex-col gap-2 rounded-xl border border-border bg-surface/50 p-4">
                    {project.impact.map((point) => (
                      <div key={point} className="flex items-start gap-2.5">
                        <TrendingUp
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span className="text-xs leading-relaxed text-foreground/85">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 border-t border-border pt-4">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
