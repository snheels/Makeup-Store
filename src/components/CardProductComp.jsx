import { Card } from "flowbite-react";

export default function CardProductComp({ item, updateSelected }) {
  return (
    <Card
      className="hover:shadow-xl transition-shadow duration-300 overflow-hidden group h-full ms-5 mb-7"
      imgAlt={item.name}
      imgSrc={item.image_link}
    >
      <div>
        <div className="flex justify-between items-start">
          <h5 className="text-lg font-semibold text-gray-800 line-clamp-1">
            {item.brand}
          </h5>
        </div>
        <p className="text-sm text-gray-800 line-clamp-2 min-h-10 font-medium">
          {item.name}
        </p>

        {item.description && (
          <div>
            <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
              {item.description}
            </p>
          </div>
        )}
        
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">Price</span>
            <span className="font-bold text-xl text-gray-800">
              ${item.price}
            </span>
          </div>
          <button
            onClick={() => updateSelected(item)}
            className="bg-[#F875AA] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg flex items-center gap-2"
          >
            Add
          </button>
        </div>
      </div>
    </Card>
  );
}