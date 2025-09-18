import styles from "./MessageBubble.module.css";
import { FaUserCircle, FaRobot } from "react-icons/fa";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const MessageBubble = ({ from, text }) => {
    const isUser = from === "user";

    // Limpia Markdown básico
    const cleanMarkdown = (text) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, "$1") // negritas
            .replace(/\*(.*?)\*/g, "$1")     // cursivas
            .replace(/`(.*?)`/g, "$1");      // código inline
    };

    // Formatea texto en párrafos y bloques de código
    const formatText = (rawText) => {
        const cleaned = cleanMarkdown(rawText);

        return cleaned.split(/\n{2,}/).map((block, index) => {
        if (block.trim().startsWith("```")) {
            const code = block.replace(/```(js|javascript)?/g, "").trim();
            return (
                <SyntaxHighlighter
                    key={index}
                    language="javascript"
                    style={oneDark}
                    customStyle={{
                    borderRadius: "8px",
                    fontSize: "0.9rem",
                    padding: "1rem",
                    margin: "0.5rem 0",
                    backgroundColor: "var(--surface-muted)",
                    }}
                >
                    {code}
                </SyntaxHighlighter>
            );
        } else {
            return (
                <p key={index} className={styles.paragraph}>
                    {block.trim()}
                </p>
            );
        }
        });
    };

    return (
        <div className={`${styles.bubbleWrapper} ${isUser ? styles.alignRight : styles.alignLeft}`}>
            <div className={styles.icon}>
                {isUser ? <FaUserCircle size={24} /> : <FaRobot size={24} />}
            </div>
            <div className={`${styles.bubble} ${isUser ? styles.user : styles.bot}`}>
                {formatText(text)}
            </div>
        </div>
    );
};

export default MessageBubble;