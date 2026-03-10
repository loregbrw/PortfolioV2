import type { Project } from "@/types";
import { useTranslation } from "react-i18next";

import useInView from "@/hooks/useInView";
import styles from "./ProjectCard.module.scss";

import TagWrapper from "@/components/ui/TagWrapper"
import githubSvg from "@/assets/icons/github.svg"

const ProjectCard = ({ project }: { project: Project }) => {
    const { t } = useTranslation();
    const { ref, inView } = useInView(0.2);

    const base = `projects.items.${project.id}`;

    return (
        <article ref={ref} className={`${styles.card} ${inView ? styles.visible : ""}`}>
            <div className={styles.imageWrapper}>
                <img src={project.image} alt={project.id} />
                {project.repo && (
                    <a href={project.repo} target="_blank" rel="noopener noreferrer" className={styles.overlay}>
                        <img src={githubSvg} alt="GitHub repository" width={32} height={32} className={styles.githubIcon} />
                        <span>{t("projects.repository")}</span>
                    </a>
                )}
            </div>

            <div className={styles.content}>
                <h4>{t(`${base}.title`)}</h4>
                <span className={styles.cardDesc}>{t(`${base}.description`)}</span>

                <ul className={styles.tags}>
                    <TagWrapper skills={project.tags} />
                </ul>
            </div>
        </article>
    );
};

export default ProjectCard;