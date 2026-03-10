import { useTranslation } from 'react-i18next';

import { EXPERIENCES } from '@/data';
import Timeline from '@/components/Timeline';
import TimelineItem from '@/components/TimelineItem';

import useInView from '@/hooks/useInView';

import styles from './Experience.module.scss';

const Experience = () => {
    const { t } = useTranslation();
    const { ref, inView } = useInView();

    return (
        <section id="experience" ref={ref} className={`${styles.experience} ${inView ? styles.visible : ''}`}>
            <div className={styles.inner}>
                <h2 className={styles.title}>{t('experience.title')}</h2>
                <Timeline>
                    {EXPERIENCES.map(({ id }) => (
                        <TimelineItem
                            key={id}
                            period={t(`experience.items.${id}.period`)}
                            title={t(`experience.items.${id}.role`)}
                            subtitle={t(`experience.items.${id}.company`)}
                            description={t(`experience.items.${id}.description`)}
                        />
                    ))}
                </Timeline>
            </div>
        </section>
    );
};

export default Experience;