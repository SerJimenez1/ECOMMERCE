export default function ProductCard({ product }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow-lg hover:scale-105 transition">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-lg" />

      <h3 className="text-white font-bold mt-3">{product.name}</h3>
      <p className="text-gray-400 mt-1">S/. {product.price}</p>

      <button className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">
        Agregar al carrito
      </button>
    </div>
  );
}
