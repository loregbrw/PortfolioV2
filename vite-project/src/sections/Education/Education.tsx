import { useTranslation } from 'react-i18next';

import { EDUCATION } from '@/data';

import Timeline from '@/components/Timeline';
import TimelineItem from '@/components/TimelineItem';

import useInView from '@/hooks/useInView';

import styles from './Education.module.scss';

const Education = () => {
    const { t } = useTranslation();
    const { ref, inView } = useInView();

    return (
        <section id="education" ref={ref} className={`${styles.education} ${inView ? styles.visible : ''}`}>
            <div className={styles.inner}>
                <h2 className={styles.title}>{t('education.title')}</h2>
                <Timeline>
                    {EDUCATION.map(({ id }) => (
                        <TimelineItem
                            key={id}
                            period={t(`education.items.${id}.period`)}
                            title={t(`education.items.${id}.degree`)}
                            subtitle={t(`education.items.${id}.institution`)}
                        />
                    ))}
                </Timeline>
            </div>
        </section>
    );
};

export default Education;
