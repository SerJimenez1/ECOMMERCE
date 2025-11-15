import { useParams, Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function CategoriaDetalle() {
  const { slug } = useParams();

  const categoryNames = {
    figuras: "Figuras Coleccionables",
    funko: "Funko Pops",
    cartas: "Juegos de Cartas",
    rol: "Juegos de Rol",
    merch: "Merchandising Anime",
  };

  const titulo = categoryNames[slug] || "Categoría";

  // ⬇⬇⬇ AQUÍ CAMBIAS png → jpg SI LO NECESITAS
  const heroImage = `/images/categories/${slug}.png`; 
  // EJEMPLO: `/images/categories/${slug}.jpg`

  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const PAGE_SIZE = 8;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [priceMin, priceMax, sortBy, slug]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.categorySlug === slug);

    const min = parseFloat(priceMin);
    const max = parseFloat(priceMax);

    if (!Number.isNaN(min)) list = list.filter((p) => p.price >= min);
    if (!Number.isNaN(max)) list = list.filter((p) => p.price <= max);

    switch (sortBy) {
      case "price-asc":
        list = list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = list.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    return list;
  }, [slug, priceMin, priceMax, sortBy]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      <div className="w-full bg-black text-white text-center py-2 tracking-wide">
        Envíos gratis en compras superiores a S/ 100
      </div>

      {/* HERO */}
      <section className="relative h-[36vh] md:h-[40vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt={titulo}
            onError={(e) => { e.currentTarget.style.display = "none"; }}
            className="w-full h-full object-cover opacity-20" 
            // ← OPACIDAD MÁS BAJA
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/60" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md max-w-3xl"
          >
            <h1 className="text-3xl md:text-4xl font-bold">{titulo}</h1>
            <p className="mt-2 text-sm text-gray-700">
              Explora nuestra selección de {titulo.toLowerCase()}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FILTROS */}
      <div className="max-w-6xl mx-auto px-6 mt-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div className="flex items-center gap-3 flex-wrap">
            <label className="text-sm">Precio:</label>

            <input
              type="number"
              placeholder="Min"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              className="w-20 px-3 py-2 border rounded-md text-sm"
            />

            <span className="opacity-60">—</span>

            <input
              type="number"
              placeholder="Max"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              className="w-20 px-3 py-2 border rounded-md text-sm"
            />
          </div>

          {/* ORDEN */}
          <div className="flex items-center gap-3">
            <div className="text-sm opacity-80">{total} productos</div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border rounded-md text-sm"
            >
              <option value="default">Orden: recomendados</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>
          </div>
        </div>
      </div>

      {/* GRID + PAGINACIÓN */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {pageItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="flex items-center justify-between mt-8">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((s) => Math.max(1, s - 1))}
              disabled={page === 1}
              className="px-3 py-2 border rounded-md disabled:opacity-40"
            >
              Anterior
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-2 rounded-md border ${
                    page === i + 1 ? "bg-black text-white border-black" : "bg-white"
                  } text-sm`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setPage((s) => Math.min(totalPages, s + 1))}
              disabled={page === totalPages}
              className="px-3 py-2 border rounded-md disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>

          <div className="text-sm opacity-80">
            Página {page} de {totalPages}
          </div>
        </div>
      </main>
    </div>
  );
}
