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
      'Next.js',
      'Redux Toolkit',
      'React Hooks',
      'TanStack Query',
      'LitElement',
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
    items: ['Jest', 'Enzyme', 'Unit & Integration Testing', 'SonarQube'],
  },
  {
    category: 'Architecture & Integration',
    description: 'How the pieces connect in production',
    items: [
      'REST APIs',
      'RBAC',
      'SSR',
      'Mapbox GL JS',
      'Firebase / Firestore',
      'SAP Commerce (Hybris)',
      'Klarna Payments',
    ],
  },
  {
    category: 'Tools & Platforms',
    description: 'Day-to-day engineering workflow',
    items: ['Docker', 'Git', 'GitLab', 'JIRA', 'Confluence', 'Postman'],
  },
  {
    category: 'AI-Assisted Development',
    description: 'Shipping faster without cutting corners',
    items: ['GitHub Copilot', 'Claude', 'Cursor'],
  },
]
