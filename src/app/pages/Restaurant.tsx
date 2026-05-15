import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft, ShoppingCart, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

const MOCK_PRODUCTS = [
  { id: "p1", name: "Pizza Margarita", price: 10.5 },
  { id: "p2", name: "Hamburguesa Clásica", price: 8.9 },
  { id: "p3", name: "Ensalada César", price: 7.0 },
  { id: "p4", name: "Patatas Fritas", price: 3.5 },
  { id: "p5", name: "Refresco", price: 2.0 },
];

export function Restaurant() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  // In a real app we'd fetch restaurant by ID
  const restaurantName = id === "r1" ? "Pizzería La Mamma" : "Restaurante";

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white p-4 flex items-center shadow-sm z-10 sticky top-0">
        <button
          onClick={() => navigate(-1)}
          className="p-2 mr-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 truncate flex-1">
          {restaurantName}
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <h2 className="font-semibold text-gray-700 mb-2">Menú</h2>
        {MOCK_PRODUCTS.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100"
          >
            <div>
              <h3 className="font-bold text-gray-800">{product.name}</h3>
              <p className="text-gray-600">€{product.price.toFixed(2)}</p>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium flex items-center space-x-1 active:bg-gray-200"
            >
              <Plus className="w-4 h-4" />
              <span>Agregar</span>
            </button>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <Link
          to="/cart"
          className="w-full bg-blue-600 text-white rounded-lg py-4 font-semibold flex items-center justify-center space-x-2 relative"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Ir al carrito</span>
          {totalItems > 0 && (
            <span className="absolute right-4 bg-white text-blue-600 text-xs font-bold px-2 py-1 rounded-full">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}
