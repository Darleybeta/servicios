import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/header.css";

export default function Header() {
  const { usuario, logout } = useAuth();

  if (!usuario) return null;

  return (
    <nav className="nav">
      <h3 className="logo">Manzanas del Cuidado</h3>
      <div className="links">
        <Link to="/principal">Inicio</Link>
        <Link to="/servicios">Servicios</Link>
        <Link to="/mapas">Mapas</Link>
        <Link to="/perfil">Perfil</Link>
        <button className="logout" onClick={logout}>Salir</button>
      </div>
    </nav>
  );
}
