import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import CardProductComp from "./CardProductComp";
import ModalComp from "./ModalComp";

export default function CardComp({ data }) {
  const { addToCart } = useContext(CartContext);

  const [openModal, setOpenModal] = useState(false);
  const [selected, setSelected] = useState(null);

  function updateSelected(item) {
    setSelected(item);
    setOpenModal(true);
  }

  function handleClose() {
    setOpenModal(false);
  }

  function handleBtnKeranjang(item, qty, selectedShade) {
    addToCart(item, qty, selectedShade);
    setOpenModal(false);
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-6">
        { data?.map((item) => (
          <CardProductComp
            key={item.id}
            item={item}
            updateSelected={updateSelected}
          />
        ))}
      </div>

      <ModalComp
        item={selected}
        openModal={openModal}
        handleClose={handleClose}
        handleBtnKeranjang={handleBtnKeranjang}
      />
    </>
  );
}