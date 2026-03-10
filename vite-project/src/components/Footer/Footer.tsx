import { useTranslation } from 'react-i18next';
import { SOCIAL_LINKS } from '@/data';

import styles from './Footer.module.scss';

const Footer = () => {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <p className={styles.copy}>© {year} {t('home.name')}</p>
                <ul className={styles.links}>
                    {SOCIAL_LINKS.slice(0, 2).map(({ id: label, url }) => (
                        <li key={label}>
                            <a href={url} target="_blank" rel="noopener noreferrer">
                                {t(`contact.${label}`)}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
};

export default Footer;

