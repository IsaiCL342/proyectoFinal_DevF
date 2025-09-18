import styles from "./Sidebar.module.css";
import {
    FaComments,
    FaSignOutAlt,
    FaHome,
    FaUserCircle,
    FaCog,
    FaMoon,
    FaSun,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ navegación interna
import RobyLogo from "../../assets/RobyLogo.svg";
import {
    createChatSession,
    getChatSessions,
    deleteChatSession,
} from "../../services/chats";
import { FaRegFolderOpen, FaTrashAlt } from "react-icons/fa";

const Sidebar = ({ user, onLogout }) => {
    const [darkMode, setDarkMode] = useState(true);
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate(); // ✅

    const userEmail = user?.email;

    const toggleTheme = () => {
        const newTheme = darkMode ? "light" : "dark";
        setDarkMode(!darkMode);
        document.documentElement.setAttribute("data-theme", newTheme);
    };

    const fetchSessions = async () => {
        setLoading(true);
        try {
        const data = await getChatSessions(userEmail);
        setSessions(data);
        } catch (err) {
        console.error("Error al cargar sesiones:", err.message);
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        if (userEmail) fetchSessions();
    }, [userEmail]);

    const handleNewChat = async () => {
        try {
        const newChatId = await createChatSession(userEmail);
        navigate(`/chat/${newChatId}`); // ✅ navegación interna
        } catch (err) {
        console.error("Error al crear nuevo chat:", err.message);
        }
    };

    const handleDelete = async (chatId) => {
        try {
        await deleteChatSession(chatId);
        setSessions((prev) => prev.filter((s) => s._id !== chatId));
        } catch (err) {
        console.error("Error al eliminar sesión:", err.message);
        }
    };

    return (
        <div className={styles.sidebar}>
            {/* Contenedor superior */}
            <div className={styles.top}>
                <div className={styles.brandHeader}>
                <img src={RobyLogo} alt="Roby Logo" className={styles.logo} />
                <span className={styles.brand}>ROBY</span>
                </div>
                <nav className={styles.menu}>
                <button className={styles.item} onClick={() => navigate("/")}>
                    <FaHome /> <span>Inicio</span>
                </button>
                <button className={styles.item} onClick={handleNewChat}>
                    <FaComments /> <span>Nuevo chat</span>
                </button>
                <button className={styles.item}>
                    <FaCog /> <span>Configuración</span>
                </button>
                <button className={styles.item} onClick={toggleTheme}>
                    {darkMode ? <FaSun /> : <FaMoon />} <span>Tema</span>
                </button>
                </nav>

                
            </div>
            
            {/* Lista de sesiones */}
            <h4 className={styles.sessionTitle}>Chats anteriores</h4>
            <div className={styles.sessionList}>
                
                {loading ? (
                    <p className={styles.loading}>Cargando...</p>
                ) : (
                    <ul className={styles.sessionItems}>
                    {sessions.map((session) => (
                        <li key={session._id} className={styles.sessionItem}>
                        <button
                            className={styles.sessionButton}
                            onClick={() => navigate(`/chat/${session._id}`)}
                        >
                            {session.title || "Chat sin título"}
                        </button>
                        <button
                            className={styles.deleteButton}
                            onClick={() => handleDelete(session._id)}
                        >
                            <FaTrashAlt className={styles.iconDanger} />
                        </button>
                        </li>
                    ))}
                    </ul>
                )}
            </div>

            <div className={styles.spacer} />

            {/* Contenedor inferior */}
            <div className={styles.footer}>
                <button
                className={`${styles.item} ${styles.itemDanger}`}
                onClick={onLogout}
                >
                <FaSignOutAlt /> <span>Cerrar sesión</span>
                </button>
                <div className={styles.userInfo}>
                <FaUserCircle size={20} />
                <span className={styles.username}>
                    {user?.email?.split("@")[0]}
                </span>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;