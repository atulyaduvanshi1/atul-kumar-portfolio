import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Container } from '@/components/common/Container'

export function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center py-24">
      <Container className="flex flex-col items-center text-center">
        <span className="text-sm font-medium text-accent">404</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-sm text-balance text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          to="/"
          className={buttonVariants({ variant: 'accent', className: 'mt-8' })}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
      </Container>
    </section>
  )
}
