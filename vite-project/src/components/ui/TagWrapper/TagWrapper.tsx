import type { TagProps } from '../Tag/Tag';

import Tag from '../Tag';
import styles from './TagWrapper.module.scss';

interface TagWrapperProps extends TagProps {
    skills: string[]
}

const TagWrapper = ({ skills, variant, ...props }: TagWrapperProps) => (
    <div className={styles.wrapper}>
        {skills.map(skill => (
            <li key={skill}><Tag variant={variant} {...props}>{skill}</Tag></li>
        ))}
    </div>
);

export default TagWrapper;
