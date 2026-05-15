import { Link } from "react-router";
import { CheckCircle2 } from "lucide-react";

export function Confirmation() {
  const orderNumber = Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="flex flex-col h-full bg-green-50">
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            ¡Pedido Confirmado!
          </h1>
          <p className="text-gray-600">
            Tu pedido está siendo preparado y llegará pronto.
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100 w-full max-w-sm">
          <p className="text-sm text-gray-500 mb-1">Número de orden</p>
          <p className="font-mono text-xl font-bold text-gray-800">
            #{orderNumber}
          </p>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-green-100 rounded-t-3xl shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <Link
          to="/"
          className="w-full bg-green-600 text-white rounded-lg py-4 font-semibold shadow-sm active:bg-green-700 transition-colors flex items-center justify-center"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
