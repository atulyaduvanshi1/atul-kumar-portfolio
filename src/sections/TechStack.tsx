import type { IconType } from 'react-icons'
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiRedux,
  SiTailwindcss,
  SiSass,
  SiJest,
  SiDocker,
  SiGit,
  SiJira,
  SiFirebase,
  SiBootstrap,
  SiMui,
  SiStorybook,
  SiPostman,
  SiHtml5,
  SiCss,
  SiVite,
  SiWebpack,
} from 'react-icons/si'
import { techStack, type TechItem } from '@/data'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'

const iconMap: Record<TechItem['icon'], IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  redux: SiRedux,
  tailwind: SiTailwindcss,
  sass: SiSass,
  jest: SiJest,
  docker: SiDocker,
  git: SiGit,
  jira: SiJira,
  firebase: SiFirebase,
  bootstrap: SiBootstrap,
  mui: SiMui,
  storybook: SiStorybook,
  postman: SiPostman,
  html5: SiHtml5,
  css3: SiCss,
  vite: SiVite,
  webpack: SiWebpack,
}

function Marquee({
  items,
  reverse = false,
}: {
  items: TechItem[]
  reverse?: boolean
}) {
  const doubled = [...items, ...items]

  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused]"
        style={{
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {doubled.map((tech, i) => {
          const Icon = iconMap[tech.icon]
          return (
            <div
              key={`${tech.name}-${i}`}
              className="flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground/90"
            >
              <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
              {tech.name}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function TechStack() {
  const midpoint = Math.ceil(techStack.length / 2)
  const rowOne = techStack.slice(0, midpoint)
  const rowTwo = techStack.slice(midpoint)

  return (
    <section
      aria-label="Technology stack"
      className="border-y border-border py-16"
    >
      <Container>
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I reach for daily"
          className="mb-10"
        />
      </Container>
      <div className="flex flex-col gap-4">
        <Marquee items={rowOne} />
        <Marquee items={rowTwo} reverse />
      </div>
    </section>
  )
}
