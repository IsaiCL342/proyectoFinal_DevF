import LoginForm from "./LoginForm";
import styles from "./LoginPage.module.css";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.page}>
            <div className={styles.header} onClick={() => navigate("/")}>
                <img src="/src/assets/RobyLogo.svg" alt="Roby Logo" className={styles.logo} />
                <span className={styles.brand}>Roby</span>
            </div>

            <LoginForm />
        </div>
    );
};

export default LoginPage;