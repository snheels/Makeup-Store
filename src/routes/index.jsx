import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Products from "../pages/products";
import Template from "../Template";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";

export const router = createBrowserRouter([
  { 
    path: "/",
    element: <Template />,
    children: [
      {path: "/", element: <App />},
      {path: "/products", element: <Products />},
      {path: "/cart", element: <Cart />},
      {path: "/checkout", element: <Checkout />}
    ]
  }
]);
