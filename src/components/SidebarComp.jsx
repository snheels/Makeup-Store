import {
  Sidebar,
  SidebarCollapse,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
} from "flowbite-react";
import sidebarCategories from "../SidebarCategories";

export default function SidebarComp({ onFilter }) {
  return (
    <div className="bg-white">
      <Sidebar className="bg-white [&_div]:bg-white [&_li]:bg-white [&_ul]:bg-white">
        <div className="p-4 bg-white">
          <h3 className="text-sm font-normal text-[#3e29314f] uppercase tracking-wider">
            Makeup Categories
          </h3>
        </div>
        <hr className="border-gray-200" />
        <SidebarItems className="bg-white">
          <SidebarItemGroup className="space-y-1 bg-white">
            { sidebarCategories.map((item) => (
              <SidebarCollapse
                key={item.value}
                label={item.label}
                className="bg-white [&>button]:bg-white text-[#f875aa]"
              >
                <div className="pl-6 pr-2 space-y-0.5 bg-white">
                  {item.categories.map((categories) => (
                    <SidebarItem
                      key={categories}
                      onClick={() => onFilter(item.value, categories)}
                      className="bg-white text-xs font-normal text-gray-600 hover:text-[#f875aa] py-2 px-3 rounded-md"
                    >
                      {categories}
                    </SidebarItem>
                  ))}
                </div>
              </SidebarCollapse>
            ))}
          </SidebarItemGroup>
        </SidebarItems>
      </Sidebar>
    </div>
  );
}
