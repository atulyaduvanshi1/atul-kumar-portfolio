import nagarroLogo from '@/assets/images/nagarro-logo.png'
import globalLogicLogo from '@/assets/images/globallogic-logo.png'

export interface Engagement {
  client: string
  period: string
  bullets: string[]
}

export interface ExperienceEntry {
  id: string
  role: string
  company: string
  logo: string
  location: string
  period: string
  summary: string
  highlights: string[]
  engagements: Engagement[]
  current?: boolean
}

export const experience: ExperienceEntry[] = [
  {
    id: 'nagarro',
    role: 'Associate Staff Engineer',
    company: 'Nagarro Software Pvt. Ltd.',
    logo: nagarroLogo,
    location: 'Gurgaon, India',
    period: 'Jan 2022 — Present',
    current: true,
    summary:
      'Delivering enterprise-grade digital platforms for government-backed and global retail clients — spanning frontend architecture, authentication systems, real-time data visualization, and design-system development.',
    highlights: [
      'Collaborated with product, design, QA, and backend teams across Agile sprints to build scalable React applications, enforcing coding standards through peer code reviews, SonarQube quality gates, and CI/CD pipelines.',
      'Mentored junior engineers on React, component architecture, and frontend best practices, improving onboarding time, code quality, and overall team productivity through pairing and structured code reviews.',
      'Championed Storybook-driven component development across enterprise client engagements, partnering with UI/UX designers and product managers to translate Figma designs into pixel-accurate, WCAG-compliant React interfaces using semantic HTML, ARIA attributes, and keyboard navigation.',
      'Received a "Highly Valuable" rating in the 2025–26 appraisal cycle for exceptional performance, ownership of mission-critical projects, and consistent delivery of scalable, high-quality frontend solutions.',
    ],
    engagements: [
      {
        client:
          'Government-affiliated smart-city digital platform — Saudi Arabia',
        period: 'May 2025 — Present',
        bullets: [
          'Developed scalable dashboard applications using Next.js, React, and TypeScript with App Router, server components, reusable layouts, and a modular component architecture supporting three distinct user roles.',
          'Built and maintained a scalable design system using Tailwind CSS and shadcn/ui, ensuring consistent styling across the platform; containerized local development and builds with Docker for environment parity.',
          'Implemented JWT authentication using short-lived access tokens and refresh tokens, with RBAC for Admin, Company, and Partner roles enforcing permissions across protected routes and actions.',
          'Built modular custom React hooks and leveraged Redux Toolkit for centralized state management, simplifying complex state logic across authentication and dashboard modules.',
          'Engineered interactive Mapbox GL JS visualizations with marker clustering, custom overlays, and animated transitions, powering real-time geospatial analytics across city-wide operational dashboards.',
          'Leveraged TanStack Query for efficient server-state management, caching, and background data synchronization, reducing redundant API calls and improving data consistency.',
          'Optimized application performance through code splitting, lazy loading, memoization, and efficient rendering — achieving ~30% faster page loads, improved Core Web Vitals (LCP, INP, CLS), and seamless cross-browser compatibility.',
        ],
      },
      {
        client: 'Pan-European beauty retail e-commerce platform',
        period: 'Jan 2023 — Apr 2025',
        bullets: [
          'Built a React and TypeScript storefront serving 7 European markets — including Italy, Austria, and France — from a single scalable codebase, with domain-based locale routing resolving language, currency, and product catalog per country.',
          'Developed product listing (PLP) and detail (PDP) pages with faceted filtering, variant selection, and dynamic pricing.',
          'Built custom React hooks including useLocale and useMediaQuery to standardize shared storefront logic.',
          'Integrated product search with autosuggest and debounced queries against catalog APIs, reducing redundant network calls and improving result latency while keeping suggestions locale-aware across every supported storefront.',
          'Implemented country-specific address and postal code validation, tax display, and GDPR consent flows, meeting EU regulatory requirements across all markets and reducing failed order submissions during checkout.',
          'Owned the React checkout flow and integrated Klarna payments, with idempotent submission and graceful failure states.',
          'Contributed to migrating the monolithic storefront toward a micro-frontend architecture, enabling independent deployment of catalog and checkout domains across market teams.',
        ],
      },
      {
        client: 'Retail finance (DFM) portal — major two-wheeler manufacturer',
        period: 'Jan 2022 — Nov 2022',
        bullets: [
          "Developed a responsive DFM portal UI using React Bootstrap across the manufacturer's mobile app, dealer iPad app, and website, ensuring cross-device consistency through reusable components.",
          'Gathered requirements and built autosaving loan-enquiry forms integrated with multiple bank and NBFC financing partners.',
          'Collaborated with financers and business teams to streamline the loan enquiry workflow and turnaround time.',
          'Used React with a Redux architecture to strengthen global state management and project performance.',
        ],
      },
    ],
  },
  {
    id: 'globallogic',
    role: 'Software Engineer',
    company: 'GlobalLogic Pvt. Ltd. (Hitachi Group)',
    logo: globalLogicLogo,
    location: 'Noida, India',
    period: 'Dec 2018 — Dec 2021',
    summary:
      'Delivered responsive, high-performance frontend solutions across non-profit and healthcare domains using React, Redux, and modern JavaScript tooling within cross-functional Agile delivery teams.',
    highlights: [
      'Coordinated with designers, QA, and product owners across agile sprints to deliver features on schedule.',
      'Wrote clean, reusable, and testable code following React and Redux best practices across client projects.',
    ],
    engagements: [
      {
        client:
          "Donation-logistics platform — U.S.-based children's non-profit",
        period: 'Jan 2020 — Dec 2021',
        bullets: [
          'Implemented new features using React & Redux, refactoring class-based components to functional components with React Hooks (useState, useEffect, useReducer).',
          'Created responsive and modular UI components using SASS and the Material-UI React framework.',
          'Wrote unit tests for refactored components using Jest, improving code reliability and reducing regression bugs.',
          'Improved application load time by ~15% through component-level code splitting and optimized re-renders.',
        ],
      },
      {
        client: 'Healthcare workforce rostering platform — NHS-aligned, UK',
        period: 'Mar 2019 — Dec 2020',
        bullets: [
          'Migrated a legacy Flash-based rostering application to a modern React codebase, preserving existing functionality across all scheduling modules while improving global state management with Redux.',
          'Wrote unit and integration test cases for each module using Jest and Enzyme to ensure quality assurance.',
          'Collaborated with BAs and QA to validate rostering logic against NHS requirements, ensuring zero critical defects.',
          'Reduced manual scheduling conflicts by ~20% through real-time roster visibility and validation rules.',
          'Awarded "Spotlight of the Month" (Oct \'20) for strong technical competencies and contribution to the project.',
        ],
      },
    ],
  },
]
