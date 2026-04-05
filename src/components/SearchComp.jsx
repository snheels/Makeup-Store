import { TextInput } from "flowbite-react";
import { IoIosSearch } from "react-icons/io";

export default function SearchComp({proccessSearch}) {
  return (
    <TextInput
      id="search"
      type="text"
      icon={IoIosSearch}
      placeholder="cari nama produk"
      className="w-2xl"
      onKeyUp={proccessSearch}
    />
  );
}
