import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, CreditCard, MapPin } from "lucide-react";
import { useCart } from "../context/CartContext";

export function Checkout() {
  const navigate = useNavigate();
  const { total, clearCart } = useCart();
  const [currency, setCurrency] = useState("EUR");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [simulateError, setSimulateError] = useState(false);

  const handlePay = () => {
    if (simulateError) {
      navigate("/error");
    } else {
      clearCart();
      navigate("/confirmation");
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white p-4 flex items-center justify-between shadow-sm z-10 sticky top-0">
        <div className="flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="p-2 mr-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-800" />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Checkout</h1>
        </div>
        <span className="text-xs font-mono bg-gray-200 text-gray-600 px-2 py-1 rounded">
          ADD-2
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Prototype Toggle */}
        <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg flex justify-between items-center text-sm">
          <span className="text-orange-800 font-medium">Modo prototipo (Forzar error)</span>
          <input 
            type="checkbox" 
            checked={simulateError}
            onChange={(e) => setSimulateError(e.target.checked)}
            className="w-4 h-4"
          />
        </div>
        {/* Delivery Data */}
        <section className="space-y-3">
          <h2 className="font-semibold text-gray-700 flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <span>Datos de entrega</span>
          </h2>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-3">
            <input
              type="text"
              placeholder="Dirección completa"
              className="w-full bg-gray-50 rounded-lg p-3 outline-none border border-gray-200 focus:border-blue-500"
              defaultValue="Calle Principal 123"
            />
            <input
              type="text"
              placeholder="Teléfono"
              className="w-full bg-gray-50 rounded-lg p-3 outline-none border border-gray-200 focus:border-blue-500"
              defaultValue="600 123 456"
            />
          </div>
        </section>

        {/* Payment Method */}
        <section className="space-y-3">
          <h2 className="font-semibold text-gray-700 flex items-center space-x-2">
            <CreditCard className="w-5 h-5" />
            <span>Método de pago</span>
          </h2>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-2">
            <label className="flex items-center space-x-3 p-2">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span>Tarjeta de Crédito</span>
            </label>
            <label className="flex items-center space-x-3 p-2">
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={paymentMethod === "cash"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span>Efectivo</span>
            </label>
          </div>
        </section>

        {/* Currency Selector */}
        <section className="space-y-3">
          <h2 className="font-semibold text-gray-700">Moneda</h2>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full bg-white p-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 shadow-sm"
          >
            <option value="EUR">Euro (€)</option>
          </select>
        </section>
      </div>

      <div className="p-4 bg-white border-t border-gray-200 space-y-4">
        <div className="flex justify-between items-center font-bold text-lg text-gray-800 px-2">
          <span>Total a pagar:</span>
          <span>€{total.toFixed(2)}</span>
        </div>
        <button
          onClick={handlePay}
          className="w-full bg-green-600 active:bg-green-700 text-white rounded-lg py-4 font-bold text-lg flex items-center justify-center transition-colors"
        >
          Pagar
        </button>
      </div>
    </div>
  );
}
