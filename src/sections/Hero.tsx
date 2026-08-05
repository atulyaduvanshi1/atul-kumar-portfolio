import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import { heroStats, profile } from '@/data'
import { AnimatedCounter } from '@/components/common/AnimatedCounter'
import { Container } from '@/components/common/Container'
import { buttonVariants } from '@/components/ui/button'
import { useCursorHover } from '@/hooks/useCursorHover'

export function Hero() {
  const linkCursor = useCursorHover('link')

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      <div
        aria-hidden="true"
        className="grid-fade pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,hsl(var(--border)/0.4)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.4)_1px,transparent_1px)] bg-[size:64px_64px]"
      />
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />

      <Container className="flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6 h-24 w-24 sm:h-28 sm:w-28"
        >
          <div
            aria-hidden="true"
            className="animate-glow absolute -inset-2 rounded-full bg-accent/30 blur-xl"
          />
          <img
            src={profile.photo}
            alt={profile.name}
            width={112}
            height={112}
            className="relative h-full w-full rounded-full border-2 border-border object-cover"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.02, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 text-sm font-medium text-muted-foreground"
        >
          Hi, I&apos;m {profile.name} 👋
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          Immediate joiner · Open to Pan-India relocation & remote
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl"
        >
          Senior Frontend Engineer building{' '}
          <span className="text-gradient">interfaces that scale</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {profile.yearsExperience}+ years shipping production React, Next.js,
          and TypeScript for government, retail, fintech, and healthcare
          platforms — from design systems to Core Web Vitals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            {...linkCursor}
            className={buttonVariants({ variant: 'accent', size: 'lg' })}
          >
            View my work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            {...linkCursor}
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            Get in touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {profile.location}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid w-full max-w-3xl grid-cols-2 gap-8 border-t border-border pt-10 sm:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-center text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
