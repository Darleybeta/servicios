import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/registro.css";

export default function Registro() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="reg-container">
      <h2>Registro</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Nombre" onChange={(e) => setNombre(e.target.value)} />
        <input type="email" placeholder="Correo" onChange={(e) => setCorreo(e.target.value)} />
        <input type="password" placeholder="Contraseña" onChange={(e) => setClave(e.target.value)} />
        <button type="submit">Crear Cuenta</button>
      </form>

      <p>¿Ya tienes cuenta? <Link to="/">Inicia sesión</Link></p>
    </div>
  );
}
