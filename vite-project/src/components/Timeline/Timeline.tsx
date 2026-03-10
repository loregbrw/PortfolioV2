import type { ReactNode } from 'react';
import useInView from '@/hooks/useInView';
import styles from './Timeline.module.scss';

// ── Wrapper ────────────────────────────────────────────────────────────────

interface TimelineProps {
    children: ReactNode;
}

export const Timeline = ({ children }: TimelineProps) => (
    <div className={styles.timeline}>{children}</div>
);

// ── Item ───────────────────────────────────────────────────────────────────

interface TimelineItemProps {
    period: string;
    title: string;
    subtitle?: string;
    description?: string;
}

export const TimelineItem = ({ period, title, subtitle, description }: TimelineItemProps) => {
    const { ref, inView } = useInView(0.3);

    return (
        <article ref={ref} className={`${styles.item} ${inView ? styles.visible : ''}`}>
            <span className={styles.period}>{period}</span>
            <h4>{title}</h4>
            {subtitle    && <span className={styles.subtitle}>{subtitle}</span>}
            {description && <span className={styles.description}>{description}</span>}
        </article>
    );
};
