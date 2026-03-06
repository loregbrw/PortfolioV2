import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { NAV_LINKS } from '@/data';
import enFlag from '@/assets/flags/en-flag.png';
import ptFlag from '@/assets/flags/pt-flag.png';

import styles from './Navbar.module.scss';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleLanguage = () => {
        const next = i18n.language === 'pt' ? 'en' : 'pt';
        i18n.changeLanguage(next);
        localStorage.setItem('language', next);
    };

    const altText = i18n.language === 'pt' ? 'Switch to English' : 'Mudar para Português'

    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                <a href="#home" className={styles.logo}>Lore.</a>

                <ul className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
                    {NAV_LINKS.map(({ key, href }) => (
                        <li key={key}>
                            <a href={href} onClick={() => setMenuOpen(false)}>
                                {t(`${key}.title`)}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className={styles.actions}>
                    <button className={styles.langBtn} onClick={toggleLanguage} aria-label="Toggle language" title={altText} >
                        <img src={i18n.language === 'pt' ? enFlag : ptFlag} alt={altText} />
                    </button>

                    <button
                        className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ''}`}
                        onClick={() => setMenuOpen(prev => !prev)}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
