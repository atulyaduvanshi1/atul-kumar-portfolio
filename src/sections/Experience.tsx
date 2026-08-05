import { MapPin } from 'lucide-react'
import { experience } from '@/data'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { Badge } from '@/components/ui/badge'
import { AccordionItem } from '@/components/common/Accordion'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Seven years, five industries"
          description="From government smart-city dashboards to NHS healthcare systems — an interactive look at where I've shipped."
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[19px] hidden w-px bg-border sm:block"
          />

          <div className="flex flex-col gap-12">
            {experience.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.08}>
                <div className="relative sm:pl-14">
                  <div
                    aria-hidden="true"
                    className="absolute top-1 left-0 hidden h-10 w-10 items-center justify-center rounded-full border border-border bg-surface sm:flex"
                  >
                    <span
                      className={
                        entry.current
                          ? 'h-2.5 w-2.5 animate-pulse rounded-full bg-accent'
                          : 'h-2.5 w-2.5 rounded-full bg-muted-foreground'
                      }
                    />
                  </div>

                  <div className="glass rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <img
                          src={entry.logo}
                          alt={`${entry.company} logo`}
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-xl border border-border object-cover"
                        />
                        <div>
                          <h3 className="text-xl font-semibold text-foreground">
                            {entry.role}
                          </h3>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                            <span>{entry.company}</span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {entry.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge variant={entry.current ? 'accent' : 'default'}>
                        {entry.period}
                      </Badge>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-foreground/80">
                      {entry.summary}
                    </p>

                    <ul className="mt-5 flex flex-col gap-2.5">
                      {entry.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-border pt-2">
                      {entry.engagements.map((engagement, i) => (
                        <AccordionItem
                          key={engagement.client}
                          defaultOpen={i === 0}
                          title={engagement.client}
                          subtitle={engagement.period}
                        >
                          <ul className="flex flex-col gap-2.5">
                            {engagement.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-hover"
                                  aria-hidden="true"
                                />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </AccordionItem>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
