import type { AnchorHTMLAttributes } from 'react';
import styles from './Button.module.scss';

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
}

const Button = ({ variant = 'primary', children, className, ...props }: ButtonProps) => (
    <a className={`${styles.btn} ${styles[variant]}${className ? ` ${className}` : ''}`} {...props}>
        {children}
    </a>
);

export default Button;
