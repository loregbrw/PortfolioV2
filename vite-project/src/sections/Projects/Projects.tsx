import { useTranslation } from 'react-i18next';
import { PROJECTS } from '@/data';

import useInView from '@/hooks/useInView';
import styles from './Projects.module.scss';
import ProjectCard from '@/components/ProjectCard';


const Projects = () => {
    const { t } = useTranslation();
    const { ref, inView } = useInView();

    return (
        <section id="projects" ref={ref} className={`${styles.projects} ${inView ? styles.visible : ''}`}>
            <div className={styles.inner}>
                <h2 className={styles.title}>{t('projects.title')}</h2>
                <div className={styles.grid}>
                    {PROJECTS.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
