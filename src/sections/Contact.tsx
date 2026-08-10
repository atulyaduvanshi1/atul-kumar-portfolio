import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '@/data'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Reveal } from '@/components/common/Reveal'
import { CopyButton } from '@/components/common/CopyButton'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useContactForm } from '@/hooks/useContactForm'
import { useCursorHover } from '@/hooks/useCursorHover'

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, '')}`,
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: profile.social.linkedin,
    external: true,
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'View my GitHub',
    href: profile.social.github,
    external: true,
  },
  { icon: MapPin, label: 'Location', value: profile.location, href: undefined },
]

export function Contact() {
  const { values, errors, submitted, setField, handleSubmit } = useContactForm()
  const linkCursor = useCursorHover('link')

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something reliable"
          description="Open to Senior React Frontend Engineer roles — Pan-India relocation, remote, or hybrid."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2" y={16}>
            <div className="flex h-full flex-col gap-4">
              {contactMethods.map((method) => (
                <Card
                  key={method.label}
                  className="flex items-center justify-between gap-4 p-5"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <method.icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        {method.label}
                      </p>
                      {method.href ? (
                        <a
                          href={method.href}
                          target={method.external ? '_blank' : undefined}
                          rel={
                            method.external ? 'noreferrer noopener' : undefined
                          }
                          {...linkCursor}
                          className="block truncate text-sm font-medium text-foreground hover:text-accent"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="truncate text-sm font-medium text-foreground">
                          {method.value}
                        </p>
                      )}
                    </div>
                  </div>
                  {method.label === 'Email' && (
                    <CopyButton value={profile.email} />
                  )}
                </Card>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1} y={16}>
            <Card className="glass p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center gap-3 py-12 text-center">
                  <CheckCircle2
                    className="h-10 w-10 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold text-foreground">
                    Your email client should be open
                  </h3>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    If it didn't launch, email me directly at{' '}
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-accent hover:underline"
                    >
                      {profile.email}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'name-error' : undefined
                        }
                        placeholder="Jane Doe"
                      />
                      {errors.name && (
                        <p id="name-error" className="text-xs text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'email-error' : undefined
                        }
                        placeholder="jane@company.com"
                      />
                      {errors.email && (
                        <p id="email-error" className="text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={values.message}
                      onChange={(e) => setField('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'message-error' : undefined
                      }
                      placeholder="Tell me a bit about the role or project…"
                    />
                    {errors.message && (
                      <p id="message-error" className="text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    className="self-start"
                  >
                    Send message
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Opens your email client with this message pre-filled —
                    nothing is sent from this page.
                  </p>
                </form>
              )}
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
