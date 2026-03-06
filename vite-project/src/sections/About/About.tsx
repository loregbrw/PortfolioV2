import { useTranslation } from 'react-i18next';
import useInView from '@/hooks/useInView';
import styles from './About.module.scss';

const About = () => {
    const { t } = useTranslation();
    const { ref, inView } = useInView();

    return (
        <section id="about" ref={ref} className={`${styles.about} ${inView ? styles.visible : ''}`}>
            <div className={styles.inner}>
                <h2 className={styles.title}>{t('about.title')}</h2>
                <span>{t('about.bio')}</span>
            </div>
        </section>
    );
};

export default About;
