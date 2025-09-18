import styles from "./MessageBubble.module.css";

const TypingBubble = () => {
    return (
        <div className={`${styles.bubble} ${styles.bot}`}>
            <div className={styles.typing}>
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    );
};

export default TypingBubble;