import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

const ERP_URL = import.meta.env.VITE_ERP_URL || "http://localhost:5177";
const ETIQUETAS = { admin: "Administrador", ventas: "Ventas", logistica: "Logística", soporte: "Soporte" };

export default function SinAcceso() {
  const { perfil, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="login">
      <div className="login__card">
        <h1 className="login__title">Sin acceso</h1>
        <p className="login__subtitle">
          Tu rol ({ETIQUETAS[perfil?.rol] || "sin rol"}) no tiene permiso para esta sección del SCM.
        </p>
        {perfil?.rol === "ventas" && (
          <button className="login__submit" onClick={() => navigate("/productos")}>
            Ver productos
          </button>
        )}
        <button className="login__submit" onClick={() => (window.location.href = ERP_URL)}>
          Ir al ERP
        </button>
        <button className="login__submit" onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}