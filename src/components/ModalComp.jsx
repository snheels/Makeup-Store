import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useState } from "react";

export default function ModalComp({
  item,
  handleClose,
  openModal,
  handleBtnKeranjang,
}) {
  const [qty, setQty] = useState(1);
  const [selectedShade, setSelectedShade] = useState(null);

  function updateQty(type) {
    if (type == "+") {
      setQty((prev) => prev + 1);
    } else{
      if ( qty > 1) {
      setQty((prev) => prev - 1);
    }
    } 
  }

  function handleSelectShade(shade) {
    setSelectedShade(shade);
  }

  if (!item) return null;

  return (
    <Modal dismissible show={openModal} onClose={handleClose} size="4xl">
      <ModalHeader className="border-b-0 pb-0" />
      <ModalBody>
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/2 flex justify-center bg-gray-50 rounded-lg p-4">
              <img
                src={item.image_link}
                alt={item.name}
                className="w-full max-w-md h-auto max-h-96 object-contain"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/400x400?text=No+Image";
                }}
              />
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <div>
                <h1 className="text-sm text-[#F875AA] font-medium uppercase tracking-wider mb-2">
                  {item.brand}
                </h1>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-3xl font-bold text-[#F875AA]">
                    ${item.price}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < 4 ? "text-yellow-400" : "text-gray-300"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-700">
                  4.8 (120 reviews)
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm font-semibold text-gray-900 mb-3">SHADE</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {item.product_colors?.length > 0 ? (
                item.product_colors.map((shade, index) => {
                  const isSelected =
                    selectedShade?.hex_value === shade.hex_value;
                  return (
                    <div
                      key={index}
                      onClick={() => handleSelectShade(shade)}
                      className={`flex items-center gap-2 p-2 border rounded-lg cursor-pointer transition-all
                        ${
                          isSelected
                            ? "border-[#F875AA] ring-2 ring-[#F875AA]/40"
                            : "border-gray-200 hover:border-[#F875AA]"
                        }`}
                    >
                      <div
                        className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                        style={{ backgroundColor: shade.hex_value }}
                      />
                      <span className="text-xs text-gray-700 truncate">
                        {shade.colour_name || `Shade ${index + 1}`}
                      </span>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-gray-400 col-span-full">
                  No shade available
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm font-semibold text-gray-900 mb-3">QUANTITY</p>
            <div className="flex items-center">
              <button
                className="w-10 h-10 rounded-l-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                onClick={() => updateQty("-")}
                disabled={qty <= 1}
              >
                -
              </button>
              <span className="w-16 h-10 border-t border-b border-gray-300 flex items-center justify-center text-sm font-medium">
                {qty}
              </span>
              <button
                className="w-10 h-10 rounded-r-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                onClick={() => updateQty("+")}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </ModalBody>

      <ModalFooter className="border-t border-gray-200">
        <button
          onClick={() => {
            handleBtnKeranjang(item, qty, selectedShade);
          }}
          className="w-50 ms-150 bg-[#F875AA] text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-opacity-90 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Add to Bag ({qty})
        </button>
      </ModalFooter>
    </Modal>
  );
}
