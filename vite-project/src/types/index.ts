export interface Project {
    id: string
    tags: string[]
    access?: string
    repo?: string
    image: string
}

export interface Experience {
    id: string
}

export interface NavLink {
    key: string
    href: string
}

export interface SocialLink {
    label: string
    url: string
}
