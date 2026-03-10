import type { HTMLAttributes } from 'react';
import styles from './Tag.module.scss';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: "primary" | "accent";
}

const Tag = ({ variant = "primary", children, ...props }: TagProps) => (
    <span className={`${styles.tag} ${styles[variant]}`} {...props}>
        {children}
    </span>
);

export default Tag;
