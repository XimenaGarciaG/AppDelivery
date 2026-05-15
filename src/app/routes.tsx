import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Restaurant } from "./pages/Restaurant";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { ErrorScreen } from "./pages/Error";
import { Confirmation } from "./pages/Confirmation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "restaurant/:id", Component: Restaurant },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "error", Component: ErrorScreen },
      { path: "confirmation", Component: Confirmation },
    ],
  },
]);
