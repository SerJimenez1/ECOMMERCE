import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Tus páginas
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Categorias from "./pages/Categorias";
import CategoriaDetalle from "./pages/CategoriaDetalle"; // <-- AÑADIR
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";
import Producto from "./pages/Producto";
import Registro from "./pages/Registro";

export default function App() {
  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-900 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Catálogo */}
          <Route path="/catalogo" element={<Catalogo />} />

          {/* Producto individual */}
          <Route path="/producto/:id" element={<Producto />} />

          {/* Categorías */}
          <Route path="/categorias" element={<Categorias />} />

          {/* CATEGORÍA INDIVIDUAL */}
          <Route path="/categorias/:slug" element={<CategoriaDetalle />} />

          {/* Carrito */}
          <Route path="/carrito" element={<Carrito />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Routes>
      </div>
    </>
  );
}
