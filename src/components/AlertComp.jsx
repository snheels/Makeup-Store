import { Modal, ModalBody, ModalHeader } from "flowbite-react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function AlertComp() {
  const { alert, setAlert } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <>
      <Modal
        show={alert}
        size="md"
        popup
        dismissible
        onClose={() => {
            setAlert(false);
            navigate("/");
        }}
      >
        <ModalHeader />
        <ModalBody>
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-bold text-gray-800">
              Yeay! Berhasil! 🎉
            </h3>
            <p className="mb-5 text-gray-500">
              Pembelian produk telah dilakukan
            </p>
            <p className="mt-4 text-sm text-gray-400">
              Cek status pesananmu di halaman Order
            </p>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
}
