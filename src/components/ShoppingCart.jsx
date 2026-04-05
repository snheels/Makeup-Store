import { useContext } from "react";
import { Checkbox } from "flowbite-react";
import { FaTrash } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function ShoppingCart({ data }) {
  const { changeQty, deleteAll, deleteItem } = useContext(CartContext);

  const totalItems = data.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = data.reduce((acc, item) => acc + item.price * item.qty, 0);
  const navigate = useNavigate();

  function handleCheckout() {
    navigate("/checkout");
  }

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white">
      <h1 className="text-2xl font-bold mb-6">My Shopping Bag</h1>

      {data.length === 0 ? (
        <h1 className="text-xl text-center py-10">Keranjang Kosong</h1>
      ) : (
        <>
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            {data.length > 1 && (
              <>
                <div className="flex items-center gap-2">
                  <Checkbox className="text-[#F875AA] focus:ring-[#F875AA]" />
                  <span className="text-sm font-medium">Select all</span>
                </div>
                <p
                  className="text-sm font-medium text-red-600 hover:underline cursor-pointer"
                  onClick={deleteAll}
                >
                  Hapus semua
                </p>
              </>
            )}
          </div>

          <div className="space-y-6 py-4">
            {data.map((item, index) => (
              <div
                key={`${item.id}-${item.selectedShade?.hex_value}-${index}`}
                className="flex gap-4 pb-6 border-b border-gray-100"
              >
                <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                  <img
                    src={item.image_link}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/96x96?text=No+Image";
                    }}
                  />
                </div>

                <div className="flex-1">
                  <p className="text-sm text-[#F875AA] font-medium uppercase tracking-wider mb-1">
                    {item.brand}
                  </p>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    {item.name}
                  </h3>
                  {item.selectedShade ? (
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className="w-4 h-4 rounded-full border border-gray-300"
                        style={{
                          backgroundColor: item.selectedShade.hex_value,
                        }}
                      />
                      <span className="text-xs text-gray-600">
                        {item.selectedShade.colour_name}
                      </span>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 italic mb-2">
                      No shade available
                    </p>
                  )}
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">
                      ${item.price}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() =>
                        changeQty(item.id, "-", item.selectedShade?.hex_value)
                      }
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 h-8 flex items-center justify-center text-sm border-x border-gray-300">
                      {item.qty}
                    </span>
                    <button
                      onClick={() =>
                        changeQty(item.id, "+", item.selectedShade?.hex_value)
                      }
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <FaTrash
                    className="text-lg mt-2 text-red-500 cursor-pointer hover:text-red-700 transition-colors"
                    onClick={() =>
                      deleteItem(item.id, item.selectedShade?.hex_value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="py-4 border-t border-gray-200">
            <button className="text-sm text-gray-600 hover:text-[#F875AA] transition-colors">
              Redeem Voucher, E-Gift, SOCO Points here
            </button>
          </div>

          <div className="py-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">
                Subtotal ({totalItems} items)
              </span>
              <span className="font-bold text-lg">${subtotal}</span>
            </div>
          </div>

          <div className="pt-4 flex justify-center">
            <button
              className="bg-[#F875AA] text-white py-4 px-8 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-200 shadow-md w-[50%]"
              onClick={handleCheckout}
            >
              Checkout ({totalItems})
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center mt-4">
            *Harga belum termasuk ongkos kirim
          </p>
        </>
      )}
    </div>
  );
}
