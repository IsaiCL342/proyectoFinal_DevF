import styles from "./Login.module.css";
import { Link } from "react-router-dom";

const LoginForm = ({ form, errors, onChange, onSubmit }) => {
    return (
        <div className={styles.container}>
        <h2 className={styles.h2}>Iniciar sesión</h2>
        <form onSubmit={onSubmit} className={styles.form}>
                <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                value={form.email}
                onChange={onChange}
                className={styles.input}
                />
                <input
                type="password"
                name="password"
                placeholder="Contraseña"
                value={form.password}
                onChange={onChange}
                className={styles.input}
                />
                {errors.email && <p className={styles.error}>{errors.email}</p>}
                {errors.password && <p className={styles.error}>{errors.password}</p>}
                {errors.general && <p className={styles.error}>{errors.general}</p>}
                <button type="submit" className={styles.button}>Entrar</button>
                <p className={styles.linkText}>
                ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
                </p>
            </form>
        </div>
    );
};

export default LoginForm;