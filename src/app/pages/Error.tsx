import { Link, useNavigate } from "react-router";
import { AlertCircle } from "lucide-react";

export function ErrorScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-red-50">
      <div className="flex justify-end p-4">
        <span className="text-xs font-mono bg-white text-gray-600 px-2 py-1 rounded shadow-sm border border-gray-100">
          ADD-4
        </span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
          <AlertCircle className="w-10 h-10 text-red-500" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">
            Error al procesar pago
          </h1>
          <p className="text-gray-600">
            La app se cierra al pagar. Ha ocurrido un error inesperado al intentar procesar tu tarjeta.
          </p>
        </div>
      </div>

      <div className="p-4 space-y-3 bg-white border-t border-red-100 rounded-t-3xl shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => navigate("/checkout")}
          className="w-full bg-blue-600 text-white rounded-lg py-4 font-semibold shadow-sm active:bg-blue-700 transition-colors"
        >
          Reintentar
        </button>
        <button
          onClick={() => navigate("/cart")}
          className="w-full bg-gray-100 text-gray-700 rounded-lg py-4 font-semibold active:bg-gray-200 transition-colors"
        >
          Volver al carrito
        </button>
      </div>
    </div>
  );
}
