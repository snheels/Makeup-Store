import { createContext, useState } from "react";
export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [alert, setAlert] = useState(false); 

  function addToCart(item, qty, selectedShade) {
  setCart((prev) => {
    const exist = prev.find(
      (cartItem) =>
        cartItem.id === item.id &&
        cartItem.selectedShade?.hex_value === selectedShade?.hex_value
    );

    if (exist) {
      return prev.map((cartItem) =>
        cartItem.id === item.id &&
        cartItem.selectedShade?.hex_value === selectedShade?.hex_value
          ? { ...cartItem, qty: cartItem.qty + qty }
          : cartItem
      );
    } 

    return [
      ...prev,
      {
        ...item,
        qty,
        selectedShade,
      },
    ];
  });
}

  function changeQty(id, type, shadeHex) {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id && item.selectedShade?.hex_value === shadeHex) {
          if (type === "+") return { ...item, qty: item.qty + 1 };
          if (type === "-" && item.qty > 1)
            return { ...item, qty: item.qty - 1 };
        }
        return item;
      }),
    );
  }

  function deleteItem(id, shadeHex) {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.id === id && item.selectedShade?.hex_value === shadeHex),
      ),
    );
  }

  function deleteAll() {
    setCart([]);
  }

  function showAlert() {
        setAlert(true);
        setCart([]);
    }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, changeQty, deleteItem, deleteAll, showAlert, setAlert, alert}}
    >
      {children}
    </CartContext.Provider>
  );
}
