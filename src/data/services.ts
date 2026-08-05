export interface Service {
  id: string
  title: string
  description: string
  icon:
    | 'layout-template'
    | 'gauge'
    | 'shield'
    | 'component'
    | 'network'
    | 'users-round'
}

export const services: Service[] = [
  {
    id: 'app-architecture',
    title: 'Frontend Architecture',
    description:
      'Structuring React/Next.js applications for scale — routing, state management, and module boundaries that stay maintainable as teams and codebases grow.',
    icon: 'network',
  },
  {
    id: 'design-systems',
    title: 'Design Systems',
    description:
      'Building Storybook-driven, reusable component libraries with Tailwind CSS and shadcn/ui that turn Figma files into pixel-accurate, accessible UI.',
    icon: 'component',
  },
  {
    id: 'performance',
    title: 'Performance Optimization',
    description:
      'Code splitting, lazy loading, memoization, and rendering strategy audits that move the needle on Core Web Vitals in production.',
    icon: 'gauge',
  },
  {
    id: 'auth-rbac',
    title: 'Auth & Access Control',
    description:
      'Multi-role authentication and RBAC systems for dashboards and enterprise platforms with dynamic, secure access control.',
    icon: 'shield',
  },
  {
    id: 'dashboards',
    title: 'Data-Driven Dashboards',
    description:
      'Real-time dashboards with geospatial visualization, caching, and background sync — built on TanStack Query and Redux Toolkit.',
    icon: 'layout-template',
  },
  {
    id: 'mentorship-service',
    title: 'Team Mentorship',
    description:
      'Raising the bar on code quality and React fundamentals across a team — from code review culture to onboarding new engineers.',
    icon: 'users-round',
  },
]
