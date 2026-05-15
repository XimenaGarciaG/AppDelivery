import { Outlet } from "react-router";
import { CartProvider } from "../context/CartContext";

export function Layout() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        {/* Mobile device frame for prototype */}
        <div className="w-full max-w-[400px] h-[800px] max-h-screen bg-white shadow-xl rounded-3xl overflow-hidden flex flex-col border-[8px] border-gray-800 relative">
          <Outlet />
        </div>
      </div>
    </CartProvider>
  );
}
