import type { ReactNode } from 'react';
import styles from './Timeline.module.scss';

interface TimelineProps {
    children: ReactNode
};

const Timeline = ({ children }: TimelineProps) => (
    <div className={styles.timeline}>{children}</div>
);

export default Timeline;