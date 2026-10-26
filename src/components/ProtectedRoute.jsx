import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SinAcceso from "../pages/SinAcceso";

export default function ProtectedRoute({ children, roles = ["logistica"] }) {
  const { session, perfil, cargando } = useAuth();

  if (cargando) return <div style={{ padding: 40 }}>Cargando...</div>;
  if (!session) return <Navigate to="/login" replace />;
  if (perfil && perfil.rol !== "admin" && !roles.includes(perfil.rol)) return <SinAcceso />;

  return children;
}