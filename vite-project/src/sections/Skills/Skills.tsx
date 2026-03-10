import { useTranslation } from 'react-i18next';

import { SKILL_GROUPS, INTERESTS } from '@/data';
import SkillCard from '@/components/SkillCard';
import Tag from '@/components/ui/Tag';
import useInView from '@/hooks/useInView';

import styles from './Skills.module.scss';

const Skills = () => {
    const { t } = useTranslation();
    const { ref, inView } = useInView();

    return (
        <section id="skills" ref={ref} className={`${styles.skills} ${inView ? styles.visible : ''}`}>
            <div className={styles.inner}>
                <h2 className={styles.title}>{t('skills.title')}</h2>

                <div className={styles.groups}>
                    {SKILL_GROUPS.map(group => (
                        <SkillCard
                            key={group.id}
                            label={t(`skills.groups.${group.id}`)}
                            skills={group.skills}
                        />
                    ))}
                </div>

                <div className={styles.interests}>
                    <h4>{t('skills.interests-title')}</h4>
                    <ul className={styles.interestPills}>
                        {INTERESTS.map(interest => (
                            <li key={interest}><Tag variant="accent">{interest}</Tag></li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Skills;
