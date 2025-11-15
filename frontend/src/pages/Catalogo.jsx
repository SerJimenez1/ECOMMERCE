import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Catalogo() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  // Categorías reales del ecommerce
  const categorias = [
    "Todos",
    "Figuras Coleccionables",
    "Funko Pops",
    "Juegos de Cartas",
    "Juegos de Rol",
    "Merchandising Anime",
  ];

  const productosFiltrados =
    selectedCategory === "Todos"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="p-10 text-white">
      <h1 className="text-4xl font-bold text-center">Catálogo</h1>

      {/* Filtro */}
      <div className="flex justify-center gap-4 mt-6 flex-wrap">
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg transition ${
              selectedCategory === cat
                ? "bg-blue-600"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {productosFiltrados.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
