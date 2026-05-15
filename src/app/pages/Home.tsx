import { Link } from "react-router";
import { Search, ShoppingCart, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";

const MOCK_RESTAURANTS = [
  { id: "r1", name: "Pizzería La Mamma", type: "Italiana" },
  { id: "r2", name: "Burger King", type: "Comida Rápida" },
  { id: "r3", name: "Sushi Ya", type: "Japonesa" },
  { id: "r4", name: "Tacos El Rey", type: "Mexicana" },
];

export function Home() {
  const { items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white p-6 pb-4 shadow-sm z-10">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-4">
          App de Delivery
        </h1>
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar restaurantes..."
            className="w-full bg-gray-100 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <h2 className="font-semibold text-gray-700 mb-2">Restaurantes Cerca</h2>
        {MOCK_RESTAURANTS.map((restaurant) => (
          <Link
            key={restaurant.id}
            to={`/restaurant/${restaurant.id}`}
            className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 active:bg-gray-50 transition-colors"
          >
            <div>
              <h3 className="font-bold text-gray-800">{restaurant.name}</h3>
              <p className="text-sm text-gray-500">{restaurant.type}</p>
            </div>
            <ChevronRight className="text-gray-400 w-5 h-5" />
          </Link>
        ))}
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <Link
          to="/cart"
          className="w-full bg-blue-600 text-white rounded-lg py-4 font-semibold flex items-center justify-center space-x-2 relative"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Ver carrito</span>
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
