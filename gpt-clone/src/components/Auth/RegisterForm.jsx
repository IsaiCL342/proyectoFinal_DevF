import styles from "./Register.module.css";

const RegisterForm = ({ form, errors, onChange, onSubmit }) => {
    return (
        <div className={styles.container}>
            <h2 className={styles.h2}>Crear cuenta</h2>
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
                <input
                type="password"
                name="confirmPassword"
                placeholder="Confirmar contraseña"
                value={form.confirmPassword}
                onChange={onChange}
                className={styles.input}
                />
                {errors.email && <p className={styles.error}>{errors.email}</p>}
                {errors.password && <p className={styles.error}>{errors.password}</p>}
                {errors.confirmPassword && <p className={styles.error}>{errors.confirmPassword}</p>}
                <button type="submit" className={styles.button}>Registrarse</button>
            </form>
        </div>
    );
};

export default RegisterForm;