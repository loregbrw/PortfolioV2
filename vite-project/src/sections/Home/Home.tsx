import { useTranslation } from 'react-i18next';
import profilePhoto from '@/assets/me.jpg';
import Button from '@/components/ui/Button';
import styles from './Home.module.scss';

const Home = () => {
    const { t } = useTranslation();

    return (
        <section id="home" className={styles.home}>
            <div className={styles.content}>
                <span className={styles.greeting}>{t('home.greeting')}</span>
                <h1 className={styles.name}>{t('home.name')}</h1>
                <h3 className={styles.subtitle}>{t('home.role')}</h3>
                <span className={styles.tagline}>{t('home.tagline')}</span>
                <div className={styles.actions}>
                    <Button href="#contact">{t('home.cta_contact')}</Button>
                    <Button href="#projects" variant="secondary">{t('home.cta_projects')}</Button>
                </div>
            </div>

            <div className={styles.photoWrapper}>
                <img src={profilePhoto} alt={t('home.name')} className={styles.photo} />
            </div>
        </section>
    );
};

export default Home;
