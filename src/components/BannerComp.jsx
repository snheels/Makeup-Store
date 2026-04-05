import { Banner, BannerCollapseButton, Button } from "flowbite-react";
import { HiX } from "react-icons/hi";
export default function BannerComp() {
  return (
    <Banner className="mt-20">
      <div className="relative z-10 -mt-12 mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row justify-between items-center rounded-lg border border-gray-100 bg-[#f875aa1c] p-4 shadow-sm dark:border-gray-600 dark:bg-gray-700">
          <p className="text-sm font-normal text-gray-500 dark:text-gray-400">
            Explore warna make up mu dengan membuat akun
          </p>

          <div className="flex items-center gap-2 mt-2 md:mt-0">
            <button className="bg-[#F875AA]">Sign up</button>
            <BannerCollapseButton
              color="gray"
              className="border-0 bg-transparent text-gray-500"
            >
              <HiX className="h-4 w-4" />
            </BannerCollapseButton>
          </div>
        </div>
      </div>
    </Banner>
  );
}
