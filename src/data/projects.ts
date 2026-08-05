export interface Project {
  id: string
  name: string
  client: string
  period: string
  category: string
  description: string
  impact: string[]
  stack: string[]
  confidential: boolean
}

export const projects: Project[] = [
  {
    id: 'smart-city-hub',
    name: 'Smart-City Operations Dashboard',
    client: 'Government-affiliated digital initiative — Saudi Arabia',
    period: 'May 2025 — Present',
    category: 'GovTech · Dashboards',
    description:
      'A multi-role operational dashboard for a national smart-city initiative — real-time geospatial analytics, RBAC-gated modules, and a shared design system built for long-term scale across Admin, Company, and Partner roles.',
    impact: [
      '~30% faster page loads and improved Core Web Vitals (LCP, INP, CLS)',
      'Multi-role RBAC across Admin, Company & Partner surfaces',
      'Real-time Mapbox GL JS geospatial visualizations',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'TanStack Query',
      'Tailwind CSS',
      'shadcn/ui',
      'Mapbox GL JS',
    ],
    confidential: true,
  },
  {
    id: 'marionnaud',
    name: 'Beauty Retail Commerce Platform',
    client: 'Pan-European beauty retailer',
    period: 'Jan 2023 — Apr 2025',
    category: 'Retail · E-commerce',
    description:
      'Frontend modernization for a pan-European beauty retail platform on SAP Commerce (Hybris) — migrated a LitElement frontend to React and shipped a Klarna-integrated checkout used across multiple storefronts.',
    impact: [
      'Migrated legacy LitElement frontend to React + Redux',
      'Shipped Klarna payment integration inside Hybris checkout',
      'Reusable component library adopted across SmartEdit content workflows',
    ],
    stack: [
      'React',
      'TypeScript',
      'Redux',
      'LitElement',
      'SCSS',
      'SAP Commerce (Hybris)',
    ],
    confidential: true,
  },
  {
    id: 'royal-enfield-dfm',
    name: 'Retail Finance (DFM) Portal',
    client: 'Major two-wheeler manufacturer',
    period: 'Jan 2022 — Nov 2022',
    category: 'Fintech · Retail',
    description:
      "A cross-device loan-enquiry portal spanning a two-wheeler manufacturer's mobile app, dealer iPad app, and website — built with autosaving forms integrated against multiple bank and NBFC financing partners.",
    impact: [
      'Single reusable UI shipped across app, iPad & web',
      'Autosaving forms integrated with multiple financing partners',
      'Streamlined loan-enquiry turnaround for dealer teams',
    ],
    stack: ['React', 'Redux', 'React Bootstrap'],
    confidential: true,
  },
  {
    id: 'health-roster',
    name: 'Healthcare Workforce Rostering Platform',
    client: 'Enterprise rostering software provider — NHS-aligned, UK',
    period: 'Mar 2019 — Dec 2020',
    category: 'Healthcare · Enterprise migration',
    description:
      'Migration of a legacy Flash-based NHS rostering system into a modern React application, with rostering logic validated against strict NHS requirements to zero critical defects.',
    impact: [
      '~20% fewer manual scheduling conflicts',
      'Zero critical defects against NHS validation',
      '"Spotlight of the Month" award for delivery quality',
    ],
    stack: ['React', 'Redux', 'Jest', 'Enzyme'],
    confidential: true,
  },
  {
    id: 'kid-pack-direct',
    name: 'Donation Logistics Platform',
    client: "U.S.-based children's non-profit",
    period: 'Jan 2020 — Dec 2021',
    category: 'Non-profit · Web app',
    description:
      "Feature development and a class-to-hooks refactor for a donation-logistics platform used by a U.S. children's non-profit, with a focus on load-time performance and test coverage.",
    impact: [
      '~15% faster application load time',
      'Refactored class components to functional + Hooks',
      'Added Jest coverage across refactored modules',
    ],
    stack: ['React', 'Redux', 'SASS', 'Material UI', 'Jest'],
    confidential: true,
  },
]
