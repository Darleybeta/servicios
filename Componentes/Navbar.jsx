import { Link } from "react-router-dom";
import "./Styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/inicio">Inicio</Link>
      <Link to="/registro">Registro</Link>
    </nav>
  );
}
