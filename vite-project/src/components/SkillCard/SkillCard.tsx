import styles from './SkillCard.module.scss';
import TagWrapper from "@/components/ui/TagWrapper"

interface SkillCardProps {
    label: string
    skills: string[]
}

const SkillCard = ({ label, skills }: SkillCardProps) => (
    <div className={styles.card}>
        <h4>{label}</h4>
        <ul className={styles.skills}>
            <TagWrapper skills={skills} />
        </ul>
    </div>
);

export default SkillCard;
