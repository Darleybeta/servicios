import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "./Pages/Inicio";
import Registro from "./Pages/Registro";
import Principal from "./Pages/Principal";
import Servicios from "./Pages/Servicios";
import Mapas from "./Pages/Mapas";
import Perfil from "./Pages/Perfil";
import ProtectedRoute from "./Componentes/ProtectedRoute";
import Header from "./Componentes/Header";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Header /> {/* solo se muestra si hay usuario */}
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas protegidas */}
        <Route
          path="/principal"
          element={
            <ProtectedRoute>
              <Principal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/servicios"
          element={
            <ProtectedRoute>
              <Servicios />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mapas"
          element={
            <ProtectedRoute>
              <Mapas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Perfil />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
