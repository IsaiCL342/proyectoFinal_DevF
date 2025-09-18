import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

const NotFound = () => {
    return (
        <div className={styles.container}>
            <h2>404 - Página no encontrada</h2>
            <p>La ruta que buscas no existe.</p>
            <Link to="/" className={styles.link}>Volver al inicio</Link>
        </div>
    );
};

export default NotFound;