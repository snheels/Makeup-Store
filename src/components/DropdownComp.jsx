import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropdownComp({processSort}) {
  return (
    <Dropdown
      className="text-xs text-[#F875AA] bg-[#fffff] hover:bg-[#ffff] focus:bg-[#ffff] active:bg-[#ffff]"
      label="Sort By" dismissOnClick={false}
    >
      <DropdownItem onClick={() => processSort("harga termurah")}>Harga Termurah</DropdownItem>
      <DropdownItem onClick={() => processSort("harga termahal")}>Harga Termahal</DropdownItem>
      <DropdownItem onClick={() => processSort("A-Z")}>Nama Produk A-Z</DropdownItem>
      <DropdownItem onClick={() => processSort("Z-A")}>Nama Produk Z-A</DropdownItem>
    </Dropdown>
  );
}
