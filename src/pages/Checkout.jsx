import { useContext } from "react";
import FormAddress from "../components/FormAddress";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart, showAlert } = useContext(CartContext);

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const total = subtotal + 3;

  return (
    <div className="flex p-10">
      <div className="left w-1/2 pr-6">
        <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-200">
          <svg className="w-6 h-6 text-[#F875AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <h1 className="text-2xl font-semibold text-gray-800">
            Alamat Pengiriman
          </h1>
        </div>
        <FormAddress />
      </div>
      <div className="right w-1/2 pl-6">
        <div className="flex items-center gap-2 mb-6 pb-2 border-b border-gray-200">
          <svg className="w-6 h-6 text-[#F875AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h1 className="text-2xl font-semibold text-gray-800">
            Ringkasan Belanja
          </h1>
        </div>

        {cart.length === 0 ? (
          <h2 className="text-center text-xl py-10">Keranjang Kosong</h2>
        ) : (
          <>
            <div className="space-y-6 py-4 max-h-125 overflow-y-auto">
              {cart.map((item, index) => (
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

                    <div className="mt-2">
                      <span className="text-sm text-gray-600">
                        Jumlah: {item.qty}
                      </span>
                    </div>
                  </div>

                  <div className="text-right min-w-25">
                    <p className="font-bold text-[#F875AA]">
                      ${(item.price * item.qty)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="py-4 border-t border-gray-200 mt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">
                  Subtotal ({totalItems} items)
                </span>
                <span className="font-bold">${subtotal}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Ongkos Kirim</span>
                <span className="text-gray-400">$3</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold mt-3 pt-3 border-t border-gray-200">
                <span>Total</span>
                <span className="text-[#F875AA]">${total}</span>
              </div>
            </div>

            <div className="pt-4 flex justify-center">
              <button
                className="bg-[#F875AA] text-white py-4 px-8 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-200 shadow-md w-[50%]"
                onClick={showAlert}
              >
                Selesaikan Pembayaran ({totalItems})
              </button>
            </div>
          </>
        )}
      </div> 
    </div> 
  );
}