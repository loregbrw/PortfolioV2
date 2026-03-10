import { useTranslation } from 'react-i18next';

import { SOCIAL_LINKS } from '@/data';
import Button from '@/components/ui/Button';
import useInView from '@/hooks/useInView';

import styles from './Contact.module.scss';

const Contact = () => {
    const { t } = useTranslation();
    const { ref, inView } = useInView();

    return (
        <section id="contact" ref={ref} className={`${styles.contact} ${inView ? styles.visible : ''}`}>
            <div className={styles.inner}>
                <h2 className={styles.title}>{t('contact.title')}</h2>
                <span>{t('contact.subtitle')}</span>
                <ul className={styles.links}>
                    {SOCIAL_LINKS.map(({ id: label, url }) => (
                        <li key={label}>
                            <Button href={url} variant="ghost" target="_blank" rel="noopener noreferrer">
                                {t(`contact.${label}`)}
                            </Button>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Contact;
