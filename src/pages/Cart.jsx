import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import ShoppingCart from "../components/ShoppingCart";

export default function Cart() {
  const { cart } = useContext(CartContext);
  return <ShoppingCart data={cart} />;
}