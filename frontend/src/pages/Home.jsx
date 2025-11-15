import { motion } from "framer-motion";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const nuevos = products.slice(0, 5); // últimos agregados
  const masVendidos = [products[5], products[1], products[9], products[2]];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      {/* 🔹 Banner Superior */}
      <div className="w-full bg-black text-white text-center py-2 tracking-wide">
        Envíos gratis en compras superiores a S/ 100
      </div>

      {/* 🔹 Hero */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <img
          src="/images/hero-minimal.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center"
        >
          <h1 className="text-5xl font-extrabold tracking-tight">
            Colecciona lo que te apasiona
          </h1>
          <p className="text-lg mt-4 opacity-80">
            Figuras, funkos, cartas, libros y más artículos originales.
          </p>

          <Link
            to="/catalogo"
            className="mt-6 inline-block bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition"
          >
            Ver Catálogo
          </Link>
        </motion.div>
      </section>

      {/* 🔹 Categorías Rápidas */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Categorías</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {[
            { name: "Figuras Coleccionables", slug: "figuras" },
            { name: "Funko Pops", slug: "funko" },
            { name: "Juegos de Cartas", slug: "cartas" },
            { name: "Juegos de Rol", slug: "rol" },
            { name: "Merchandising Anime", slug: "merch" },
          ].map((c) => (
            <Link
              key={c.slug}
              to={`/categorias/${c.slug}`}
              data-aos="fade-up"
              className="border rounded-xl p-6 bg-white hover:shadow-xl transition text-center font-medium"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* 🔹 Nuevos Lanzamientos */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10">Nuevos Lanzamientos</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {nuevos.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 Más Vendidos */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Más Vendidos</h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
        >
          {masVendidos.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </motion.div>
      </section>

      {/* 🔹 Footer Minimalista */}
      <footer className="bg-black text-white py-10 mt-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
          
          <div>
            <h3 className="font-bold text-lg mb-3">Colecciones</h3>
            <ul className="opacity-80 space-y-2">
              <li><Link to="/categorias/figuras">Figuras</Link></li>
              <li><Link to="/categorias/funko">Funko Pops</Link></li>
              <li><Link to="/categorias/cartas">Juegos de Cartas</Link></li>
              <li><Link to="/categorias/rol">Juegos de Rol</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">Enlaces</h3>
            <ul className="opacity-80 space-y-2">
              <li><Link to="/catalogo">Catálogo</Link></li>
              <li><Link to="/carrito">Carrito</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">Redes Sociales</h3>
            <p className="opacity-80">Instagram • TikTok • Facebook</p>
          </div>

        </div>

        <p className="text-center mt-8 opacity-60 text-sm">
          © 2025 — E-Commerce Geek Store
        </p>
      </footer>
    </div>
  );
}
