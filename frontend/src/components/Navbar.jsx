import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-purple-400">
          🎮 GeekStore
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-6 text-lg">
          <Link to="/" className="hover:text-purple-400 transition">Inicio</Link>
          <Link to="/catalogo" className="hover:text-purple-400 transition">Catálogo</Link>
          <Link to="/categorias" className="hover:text-purple-400 transition">Categorías</Link>
          <Link to="/carrito" className="hover:text-purple-400 transition">Carrito</Link>
        </div>

        {/* Login */}
        <div className="hidden md:flex">
          <Link
            to="/login"
            className="bg-purple-600 py-2 px-4 rounded-lg hover:bg-purple-700 transition"
          >
            Iniciar Sesión
          </Link>
        </div>

        {/* Menú móvil */}
        <div className="md:hidden text-3xl cursor-pointer">☰</div>
      </div>
    </nav>
  );
}
