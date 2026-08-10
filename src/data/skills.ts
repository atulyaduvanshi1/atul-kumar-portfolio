export interface SkillGroup {
  category: string
  description: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    description: 'Core languages used across production codebases',
    items: ['JavaScript (ES6+)', 'TypeScript'],
  },
  {
    category: 'Frameworks & Libraries',
    description: 'Application-layer building blocks',
    items: [
      'React.js',
      'Next.js (SSR/SSG/ISR)',
      'Redux Toolkit',
      'React Hooks',
      'TanStack Query',
    ],
  },
  {
    category: 'Styling & Design Systems',
    description: 'Turning Figma into pixel-accurate, accessible UI',
    items: [
      'Tailwind CSS',
      'shadcn/ui',
      'SASS/SCSS',
      'Bootstrap',
      'Material UI',
      'Storybook',
    ],
  },
  {
    category: 'Testing & Quality',
    description: 'Keeping large codebases regression-safe',
    items: [
      'Jest',
      'React Testing Library',
      'Enzyme',
      'Unit & Integration Testing',
      'SonarQube',
    ],
  },
  {
    category: 'Architecture & Integration',
    description: 'How the pieces connect in production',
    items: [
      'REST APIs',
      'JWT Auth',
      'RBAC',
      'Micro Frontends',
      'Mapbox GL JS',
      'Firebase / Firestore',
      'Klarna Payments',
    ],
  },
  {
    category: 'Performance & Accessibility',
    description: 'Measuring what users actually feel',
    items: [
      'Core Web Vitals',
      'Lighthouse',
      'Web Accessibility (WCAG)',
      'Semantic HTML & ARIA',
    ],
  },
  {
    category: 'Tools & Platforms',
    description: 'Day-to-day engineering workflow',
    items: [
      'Docker',
      'CI/CD Pipelines',
      'Git',
      'JIRA',
      'Webpack',
      'Vite',
      'Confluence',
      'SharePoint',
      'Postman',
      'Slack',
    ],
  },
  {
    category: 'AI-Assisted Development',
    description: 'Shipping faster without cutting corners',
    items: ['GitHub Copilot', 'Claude', 'Cursor', 'Wispr Flow'],
  },
]
