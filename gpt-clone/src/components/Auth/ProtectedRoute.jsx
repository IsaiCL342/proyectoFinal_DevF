import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth(); // 👈 usamos loading

  if (loading) return null; // 👈 espera a que se rehidrate el contexto

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
    };

export default ProtectedRoute;