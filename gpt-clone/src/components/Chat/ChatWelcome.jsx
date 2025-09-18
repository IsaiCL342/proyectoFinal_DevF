import styles from "./ChatWelcome.module.css";
import RobyLogo from "../../assets/RobyLogo.svg";

const ChatWelcome = ({ onStart }) => {
    return (
        <div className={styles.welcomeContainer}>
        <img src={RobyLogo} alt="Roby Logo" className={styles.logo} />
        <h2 className={styles.title}>Bienvenido a Roby</h2>
        <p className={styles.description}>
            Haz clic en el botón para iniciar una nueva conversación.
        </p>
        <button className={styles.startButton} onClick={onStart}>
            Iniciar chat
        </button>
        </div>
    );
};

export default ChatWelcome;