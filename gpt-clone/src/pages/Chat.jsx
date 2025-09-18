import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ChatWindow from "../components/Chat/ChatWindow";
import MessageBubble from "../components/Chat/MessageBubble";
import TypingBubble from "../components/Chat/TypingBubble";
import ChatWelcome from "../components/Chat/ChatWelcome";
import styles from "./Chat.module.css";
import { generateContent } from "../utils/geminiService";
import { saveMessage, loadHistory } from "../services/messages";
import { createChatSession } from "../services/chats";

    const ROLES = {
    USER: "user",
    BOT: "bot",
    SYSTEM: "system"
    };

    const Chat = () => {
    const { user, loading } = useAuth(); // 👈 ahora usamos loading
    const { chatId } = useParams();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loadingMessage, setLoadingMessage] = useState(false);
    const navigate = useNavigate();
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // ✅ Mostrar pantalla de bienvenida si no hay chatId
    if (!chatId) {
        const handleStartChat = async () => {
        try {
            const newChatId = await createChatSession(user.email);
            navigate(`/chat/${newChatId}`);
        } catch (err) {
            console.error("❌ Error al iniciar chat:", err.message);
        }
        };

        return <ChatWelcome onStart={handleStartChat} />;
    }

    useEffect(() => {
        if (loading) return; // 👈 espera a que se rehidrate el contexto

        if (!user) {
        navigate("/login");
        return;
        }

        loadHistory(chatId)
        .then((history) => {
            if (history.length === 0) {
            const welcomeMessage = {
                id: Date.now(),
                text: `¡Hola, ${user.email.split("@")[0]}! ¿En qué puedo ayudarte hoy? 😊`,
                sender: ROLES.SYSTEM,
                type: "welcome"
            };
            setMessages([welcomeMessage]);
            } else {
            const formatted = history.map((msg) => ({
                id: msg._id,
                text: msg.content,
                sender: msg.role || ROLES.USER
            }));
            setMessages(formatted);
            }
        })
        .catch((err) => {
            console.error("❌ Error al cargar historial:", err.message);
        });
    }, [user, chatId, navigate, loading]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || !user?.email || !chatId) {
        console.warn("❌ No se puede enviar: input vacío, usuario o chatId no definido");
        return;
        }

        setMessages((prev) => prev.filter((msg) => msg.type !== "welcome"));

        const userMessage = {
        id: Date.now(),
        text: input,
        sender: ROLES.USER
        };

        setMessages((prev) => [...prev, userMessage]);

        try {
        await saveMessage(user.email, input, ROLES.USER, chatId);
        console.log("✅ Mensaje del usuario guardado");
        } catch (err) {
        console.error("❌ Error al guardar mensaje del usuario:", err.message);
        setMessages((prev) => [
            ...prev,
            {
            id: Date.now() + 1,
            text: "⚠️ No se pudo guardar tu mensaje.",
            sender: ROLES.SYSTEM
            }
        ]);
        }

        setInput("");
        setLoadingMessage(true);

        let botText = "";

        try {
        botText = await generateContent(input);
        } catch (err) {
        botText = "Lo siento, hubo un error al generar la respuesta.";
        console.error("❌ Error al generar respuesta del bot:", err.message);
        }

        const botResponse = {
        id: Date.now() + 2,
        text: botText,
        sender: ROLES.BOT
        };

        setMessages((prev) => [...prev, botResponse]);

        try {
        await saveMessage("bot@roby.com", botText, ROLES.BOT, chatId);
        console.log("✅ Respuesta del bot guardada");
        } catch (err) {
        console.error("❌ Error al guardar mensaje del bot:", err.message);
        setMessages((prev) => [
            ...prev,
            {
            id: Date.now() + 3,
            text: "⚠️ No se pudo guardar la respuesta del bot.",
            sender: ROLES.SYSTEM
            }
        ]);
        }

        setLoadingMessage(false);
    };

    return (
        <div className={styles.container}>
            <div className={styles.messageArea}>
                <ChatWindow>
                {messages.length === 1 && messages[0].type === "welcome" && (
                    <div className={styles.welcomeText}>{messages[0].text}</div>
                )}
                {messages
                    .filter((msg) => msg.type !== "welcome")
                    .map((msg) => (
                    <MessageBubble key={msg.id} text={msg.text} from={msg.sender} />
                    ))}
                {loadingMessage && <TypingBubble />}
                <div ref={chatEndRef} />
                </ChatWindow>
            </div>

            <form onSubmit={handleSend} className={styles.form}>
                <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe un mensaje..."
                className={styles.input}
                autoComplete="off"
                />
                <button type="submit" className={styles.send} disabled={loadingMessage}>
                Enviar
                </button>
            </form>
        </div>
    );
};

export default Chat;