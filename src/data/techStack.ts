export interface TechItem {
  name: string
  icon:
    | 'react'
    | 'nextjs'
    | 'typescript'
    | 'javascript'
    | 'redux'
    | 'tailwind'
    | 'sass'
    | 'jest'
    | 'docker'
    | 'git'
    | 'jira'
    | 'firebase'
    | 'bootstrap'
    | 'mui'
    | 'storybook'
    | 'postman'
    | 'html5'
    | 'css3'
    | 'vite'
    | 'webpack'
}

export const techStack: TechItem[] = [
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Redux Toolkit', icon: 'redux' },
  { name: 'Tailwind CSS', icon: 'tailwind' },
  { name: 'SASS/SCSS', icon: 'sass' },
  { name: 'Jest', icon: 'jest' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Git', icon: 'git' },
  { name: 'JIRA', icon: 'jira' },
  { name: 'Firebase', icon: 'firebase' },
  { name: 'Bootstrap', icon: 'bootstrap' },
  { name: 'Material UI', icon: 'mui' },
  { name: 'Storybook', icon: 'storybook' },
  { name: 'Postman', icon: 'postman' },
  { name: 'HTML5', icon: 'html5' },
  { name: 'CSS3', icon: 'css3' },
  { name: 'Vite', icon: 'vite' },
  { name: 'Webpack', icon: 'webpack' },
]
