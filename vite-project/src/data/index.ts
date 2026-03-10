import type { NavLink, Project, Base, SocialLink, SkillGroup } from "@/types";

import portfolioImg from "@/assets/projects/portfolio.jpeg"

export const NAV_LINKS: NavLink[] = [
    { key: "about", href: "#about" },
    { key: "experience", href: "#experience" },
    { key: "skills", href: "#skills" },
    { key: "education", href: "#education" },
    { key: "projects", href: "#projects" },
    { key: "contact", href: "#contact" },
]

export const PROJECTS: Project[] = [
    {
        id: "portfolio",
        tags: ["React", "TypeScript", "Sass", "Vite"],
        repo: "https://github.com/loregbrw/PortfolioV2",
        image: portfolioImg,
    }
]

export const EXPERIENCES: Base[] = [
    { id: "bosch-junior" },
    { id: "bosch-trainee" },
    { id: "bosch-apprentice" },
];

export const SKILL_GROUPS: SkillGroup[] = [
    {
        id: "backend",
        skills: [
            "REST APIs",
            ".NET / ASP.NET Core",
            "Node.js",
            "Spring Boot"
        ]
    },
    {
        id: "frontend",
        skills: [
            "React",
            "TypeScript",
            "HTML",
            "CSS",
            "Sass"
        ]
    },
    {
        id: "data",
        skills: [
            "Microsoft SQL Server",
            "PostgreSQL",
            "MySQL",
            "Entity Framework",
            "Hibernate",
            "TypeORM"
        ]
    },
    {
        id: "architecture",
        skills: [
            "Object-Oriented Programming",
            "SOLID Principles",
            "REST Architecture",
            "API Design"
        ]
    },
    {
        id: "languages",
        skills: [
            "C#",
            "TypeScript",
            "Java",
            "C++",
            "C",
            "Python"
        ]
    }
]

export const INTERESTS: string[] = [
    "Software Architecture",
    "System Integration",
    "Industrial Software",
    "Distributed Systems",
    "Manufacturing Execution System (MES)",
    "APIs & Microservices",
    "IIoT (Industrial Internet of Things)"
]

export const EDUCATION: Base[] = [
    { id: "software-engineering" },
    { id: "systems-development" },
]

export const SOCIAL_LINKS: SocialLink[] = [
    { id: "github", url: "https://github.com/loregbrw" },
    { id: "linkedin", url: "https://www.linkedin.com/in/lorena-gobara-falci" },
    { id: "email", url: "mailto:loregobara@gmail.com" },
]
