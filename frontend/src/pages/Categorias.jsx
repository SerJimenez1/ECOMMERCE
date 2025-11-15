import { categories } from "../data/categories";
import { Link } from "react-router-dom";

export default function Categorias() {
  return (
    <div className="p-10 text-white">
      <h1 className="text-4xl font-bold text-center">Categorías</h1>
      <p className="text-gray-400 text-center mt-2">
        Explora nuestras categorías de productos
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-10">
        {categories.map((cat) => (
          <Link
            to={`/categoria/${cat.slug}`}
            key={cat.id}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-40 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-semibold">{cat.name}</h2>
              <p className="text-gray-400 text-sm mt-1">
                {cat.description.substring(0, 60)}...
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
