import { Card } from "flowbite-react";

export default function CardSkeletonComp() {
  const skeletonItems = Array(8).fill(null);
// [null, null,]
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 mt-0">
      { skeletonItems.map((_, index) => (
        <Card
          key={index}
          className="overflow-hidden border border-gray-200 animate-pulse"
        >
          <div className="w-full h-48 bg-gray-200"></div>
          <div className="p-4">
            <div className="flex justify-between items-start mb-3">
              <div className="h-5 w-20 bg-gray-200 rounded"></div>
            </div>
            <div className="space-y-2 mb-3">
              <div className="h-4 w-full bg-gray-200 rounded"></div>
              <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-3 w-full bg-gray-200 rounded"></div>
              <div className="h-3 w-full bg-gray-200 rounded"></div>
              <div className="h-3 w-2/3 bg-gray-200 rounded"></div>
            </div>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
              <div className="flex flex-col gap-1">
                <div className="h-3 w-10 bg-gray-200 rounded"></div>
                <div className="h-6 w-16 bg-gray-200 rounded"></div>
              </div>
              <div className="h-10 w-20 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}