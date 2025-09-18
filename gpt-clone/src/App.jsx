import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import NotFound from "./pages/NotFound";
import Sidebar from "./components/UI/Sidebar";

import './styles/theme.css';

function AppContent() {
  const { user, logout, loading } = useContext(AuthContext); // ✅ incluye loading
  const location = useLocation();

  const handleNavigation = (route) => {
    window.location.href = route === "home" ? "/" : `/${route}`;
  };

  // ✅ Mostrar sidebar también en rutas tipo /chat/:chatId
  const showSidebar = location.pathname.startsWith("/chat");

  return (
    <>
      {/* ✅ Espera a que el contexto se rehidrate antes de mostrar el sidebar */}
      {showSidebar && !loading && user && (
        <Sidebar user={user} onLogout={logout} onNavigate={handleNavigation} />
      )}

      <div
        key={location.pathname}
        className={`${showSidebar ? "mainWithSidebar" : "main"} fadeContainer`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ✅ Ruta para pantalla de bienvenida */}
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />

          {/* ✅ Ruta para sesiones activas */}
          <Route
            path="/chat/:chatId"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;