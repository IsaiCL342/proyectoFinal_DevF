import { Link } from "react-router-dom";
import styles from "./Home.module.css";

const Home = () => {
    return (
        <div className={styles.container}>
            <div className={styles.logoWrapper}>
                <img
                src="/src/assets/RobyLogo.svg"
                alt="Roby Logo"
                className={styles.logo}
                />
                <h1 className={styles.title}>Bienvenido a ROBY</h1>
            </div>
            <p className={styles.subtitle}>Conéctate y empieza a conversar</p>
            <div className={styles.buttons}>
                <Link to="/login" className={styles.btn}>Iniciar sesión</Link>
                <Link to="/register" className={styles.btn}>Registrarse</Link>
            </div>
        </div>
    );
};

export default Home;