import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from './AuthPage.module.css';
import RegisterForm from "../components/Auth/RegisterForm";
import RobyLogo from "../assets/RobyLogo.svg";

const Register = () => {
    const [form, setForm] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        if (!form.email.includes("@")) newErrors.email = "Correo inválido";
        if (form.password.length < 6) newErrors.password = "Mínimo 6 caracteres";
        if (form.password !== form.confirmPassword)
        newErrors.confirmPassword = "Las contraseñas no coinciden";
        return newErrors;
    };

    const register = async (email, password) => {
        try {
        const res = await fetch("http://localhost:3000/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.error || "Error al registrar");
        }

        return true;
        } catch (err) {
        setErrors({ general: err.message });
        return false;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
        }

        const success = await register(form.email, form.password);
        if (success) navigate("/chat");
    };

    return (
        <div className={styles.page}>
            <div className={styles.header} onClick={() => navigate("/")}>
                <img src={RobyLogo} alt="Roby Logo" className={styles.logo} />
                <span className={styles.brand}>Roby</span>
            </div>

            <RegisterForm
                form={form}
                errors={errors}
                onChange={handleChange}
                onSubmit={handleSubmit}
            />
        </div>
    );
};

export default Register;