import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Navbar.module.css";
import ThemeToggle from "../ThemeToggle";

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className={styles.navbar}>
            <Link to="/" className={styles.logo}>🤖 ROBY</Link>

            <div className={styles.links}>
                {user ? (
                <>
                    <span className={styles.user}>Hola, {user.email}</span>
                    <Link to="/chat">Chat</Link>
                    <button onClick={logout} className={styles.logout}>Cerrar sesión</button>
                </>
                ) : (
                <>
                    <Link to="/login">Iniciar sesión</Link>
                    <Link to="/register">Registrarse</Link>
                </>
                )}
                <ThemeToggle /> {/* 👈 Aquí se integra el botón de tema */}
            </div>
        </nav>
    );
};

export default Navbar;