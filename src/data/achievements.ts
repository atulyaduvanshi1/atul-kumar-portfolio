export interface Achievement {
  id: string
  title: string
  description: string
  metric?: string
  year: string
  icon: 'award' | 'trending-up' | 'star' | 'shield-check' | 'users'
}

export const achievements: Achievement[] = [
  {
    id: 'highly-valuable',
    title: '"Highly Valuable" Rating',
    description:
      'Awarded in the 2025–26 Nagarro appraisal cycle for exceptional performance, ownership of mission-critical projects, and consistent delivery of scalable frontend solutions.',
    year: '2025–26',
    icon: 'award',
  },
  {
    id: 'spotlight-of-month',
    title: 'Spotlight of the Month',
    description:
      'Recognized on an NHS-aligned healthcare rostering migration engagement for strong technical competencies and contribution to a mission-critical project.',
    year: 'Oct 2020',
    icon: 'star',
  },
  {
    id: 'core-web-vitals',
    title: '~30% Faster Page Loads',
    description:
      'Improved Core Web Vitals (LCP, INP, CLS) on a government-affiliated smart-city dashboard platform through code splitting, lazy loading, memoization, and rendering optimizations.',
    year: '2025',
    icon: 'trending-up',
  },
  {
    id: 'zero-defects',
    title: 'Zero Critical Defects',
    description:
      'Validated NHS rostering logic with QA and business analysts end-to-end, shipping the healthcare rostering migration with zero critical defects.',
    year: '2020',
    icon: 'shield-check',
  },
  {
    id: 'mentorship',
    title: 'Engineer Mentorship',
    description:
      'Mentored junior engineers on React, component architecture, and frontend best practices — improving onboarding speed and team-wide code quality.',
    year: '2022–Present',
    icon: 'users',
  },
]
