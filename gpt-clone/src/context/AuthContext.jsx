import { createContext, useState, useEffect, useContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // 👈 nuevo estado

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("auth"));
        if (storedUser) setUser(storedUser);
        setLoading(false); // 👈 termina la carga
    }, []);

    const login = async (email, password) => {
        try {
        const res = await fetch("http://localhost:3000/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Credenciales inválidas");

        localStorage.setItem("auth", JSON.stringify(data.user));
        setUser(data.user);
        return true;
        } catch (err) {
        console.error("Login error:", err.message);
        return false;
        }
    };

    const register = async (email, password) => {
        try {
        const res = await fetch("http://localhost:3000/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Error al registrar");

        localStorage.setItem("auth", JSON.stringify({ email }));
        setUser({ email });
        } catch (err) {
        throw new Error(err.message);
        }
    };

    const logout = () => {
        localStorage.removeItem("auth");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
        {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);