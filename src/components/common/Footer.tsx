import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { navLinks, profile } from '@/data'
import { useCursorHover } from '@/hooks/useCursorHover'
import { Container } from './Container'

export function Footer() {
  const linkCursor = useCursorHover('link')
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-12">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              className="text-sm font-semibold tracking-tight text-foreground"
              {...linkCursor}
            >
              Atul<span className="text-accent">.</span>dev
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {profile.title} crafting fast, accessible interfaces for
              enterprise products. {profile.location}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-foreground uppercase">
                Navigate
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...linkCursor}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-foreground uppercase">
                Connect
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    {...linkCursor}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={profile.social.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    {...linkCursor}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <FaLinkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={profile.social.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    {...linkCursor}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-foreground uppercase">
                Resume
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                <li>
                  <a
                    href={profile.resumeUrl}
                    download
                    {...linkCursor}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Download PDF
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with React 19, TypeScript & Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  )
}
