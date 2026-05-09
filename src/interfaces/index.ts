export interface Link {
  type: 'github' | 'linkedin' | 'whatsapp' | 'youtube' | 'email' | 'figma' | 'website'
  title: string
  url: string
}

export interface Project {
  id: string
  title: string
  slug: string
  description: string[]
  shortDescription: string
  imagePath: string | null
  link: string | null
  additionalLinks: Link[] | null
  tags: string[]
  // Extended details for this portfolio
  techStack: TechStackItem[]
  architecture?: string[]
  challenges?: Challenge[]
  features?: string[]
}

export interface TechStackItem {
  name: string
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'tools' | 'other'
  icon?: string
}

export interface Challenge {
  problem: string
  solution: string
}

export interface StackCategory {
  name: string
  items: StackItem[]
}

export interface StackItem {
  name: string
  level: 'expert' | 'advanced' | 'intermediate' | 'learning'
  description?: string
}

export interface Profile {
  name: string
  headline: string
  bio: string[]
  links: Link[]
}

export interface ContactInfo {
  email: string
  github: string
  linkedin: string
  location: string
}
