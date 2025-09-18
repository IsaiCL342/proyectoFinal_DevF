import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // 👈 Importa el contexto
import styles from './AuthPage.module.css';
import LoginForm from "../components/Auth/LoginForm";
import RobyLogo from "../assets/RobyLogo.svg";

const Login = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const { login } = useAuth(); // 👈 Usa la función login del contexto

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        if (!form.email.includes("@")) newErrors.email = "Correo inválido";
        if (form.password.length < 6) newErrors.password = "Mínimo 6 caracteres";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
        }

        const success = await login(form.email, form.password); // 👈 Llama al login del contexto
        console.log("Login success:", success);

        if (success) {
        navigate("/chat");
        } else {
        setErrors({ general: "Credenciales inválidas o error de conexión" });
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.header} onClick={() => navigate("/")}>
                <img src={RobyLogo} alt="Roby Logo" className={styles.logo} />
                <span className={styles.brand}>Roby</span>
            </div>

            <LoginForm
                form={form}
                errors={errors}
                onChange={handleChange}
                onSubmit={handleSubmit}
            />
        </div>
    );
};

export default Login;