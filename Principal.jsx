import { Link } from "react-router-dom";
import "../Styles/principal.css";

export default function Principal() {
  return (
    <div className="principal">
      <h2>Servicios Disponibles</h2>

      <div className="grid">
        <Link to="/servicios" className="card">Servicios</Link>
        <Link to="/mapas" className="card">Mapas</Link>
        <Link to="/perfil" className="card">Perfil</Link>
      </div>
    </div>
  );
}
