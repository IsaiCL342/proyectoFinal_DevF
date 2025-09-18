import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// Placeholder temporal
const Chat = () => <div>Chat aquí</div>;
const Login = () => <div>Formulario de login</div>;
const Register = () => <div>Formulario de registro</div>;
const NotFound = () => <div>404 - Página no encontrada</div>;

const AppRouter = () => {
    const { user } = useContext(AuthContext);

    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={user ? <Navigate to="/chat" /> : <Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
            path="/chat"
            element={user ? <Chat /> : <Navigate to="/login" />}
            />
            <Route path="*" element={<NotFound />} />
        </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;