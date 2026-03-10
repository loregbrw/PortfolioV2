export interface Base {
    id: string
}

export interface Project extends Base {
    tags: string[]
    access?: string
    repo?: string
    image: string
}

export interface SkillGroup extends Base {
    skills: string[]
}

export interface NavLink {
    key: string
    href: string
}

export interface SocialLink {
    id: string
    url: string
}