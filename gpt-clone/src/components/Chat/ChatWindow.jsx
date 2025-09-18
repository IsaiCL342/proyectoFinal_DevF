import styles from "./ChatWindow.module.css";

const ChatWindow = ({ children }) => {
    return <div className={styles.chatBox}>{children}</div>;
};

export default ChatWindow;