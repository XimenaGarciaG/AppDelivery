import { Link, useNavigate } from "react-router";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, total } = useCart();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white p-4 flex items-center shadow-sm z-10 sticky top-0">
        <button
          onClick={() => navigate(-1)}
          className="p-2 mr-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Tu Carrito</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <p className="mb-4">Tu carrito está vacío</p>
            <Link
              to="/"
              className="px-6 py-2 bg-blue-100 text-blue-700 rounded-full font-medium"
            >
              Buscar comida
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100"
              >
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">
                    {item.quantity}x {item.name}
                  </h3>
                  <p className="text-gray-600">
                    €{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="p-4 bg-white border-t border-gray-200 space-y-4">
          <div className="flex justify-between items-center font-bold text-lg text-gray-800 px-2">
            <span>Total:</span>
            <span>€{total.toFixed(2)}</span>
          </div>
          <Link
            to="/checkout"
            className="w-full bg-blue-600 text-white rounded-lg py-4 font-semibold flex items-center justify-center"
          >
            Continuar al pago
          </Link>
        </div>
      )}
    </div>
  );
}
