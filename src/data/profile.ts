import photo from '@/assets/images/atul-kumar.jpg'

export const profile = {
  name: 'Atul Kumar',
  title: 'Senior React Frontend Engineer',
  tagline: 'Building fast, accessible, enterprise-grade web apps.',
  photo,
  summary:
    'Frontend engineer with 7+ years building scalable, enterprise-grade web applications for government, retail, fintech, and healthcare clients — including storefronts serving 7 European markets and multi-role government dashboards with RBAC. Deep expertise in React, Next.js, TypeScript, Redux, and micro-frontend architecture, with hands-on ownership of design systems, complex state architecture, and performance optimization. Currently delivering government-backed smart city dashboards and global retail commerce platforms at Nagarro.',
  location: 'Lucknow, Uttar Pradesh, India',
  availability:
    'Immediate joiner · Open to Pan-India relocation, remote & hybrid',
  yearsExperience: 7,
  email: 'atulyaduvanshi1@gmail.com',
  phone: '+91 8182003015',
  resumeUrl: '/Atul_Kumar_Resume.pdf',
  social: {
    linkedin: 'https://linkedin.com/in/atulyaduvanshi',
    github: 'https://github.com/atulyaduvanshi1',
  },
  roles: ['React.js', 'Next.js', 'TypeScript', 'Micro Frontends'],
} as const

export const heroStats = [
  { label: 'Years of experience', value: 7, suffix: '+' },
  { label: 'Enterprise platforms shipped', value: 5, suffix: '+' },
  { label: 'Faster page loads delivered', value: 30, suffix: '%' },
  { label: 'Industries served', value: 4, suffix: '' },
] as const
