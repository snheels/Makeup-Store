import { Navbar, NavbarBrand } from "flowbite-react";
import { BsCart4 } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import logoYubi from "../assets/logo-yubi.png";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function NavbarComp() {
  const { cart } = useContext(CartContext);
  
  return (
    <Navbar fluid className="px-10 py-5 ms-2 me-2">
      <Link to="/">
        <NavbarBrand>
          <img src={logoYubi} alt="Logo Yu'bi" style={{ width: "50px" }} />
          <span className="text-xl font-semibold text-[#F875AA]">Yu'bi</span>
        </NavbarBrand>
      </Link>
      
      <div className="ml-auto flex items-center gap-4">
        <Link to="/cart" className="relative"> 
          <BsCart4 className="text-2xl text-[#F875AA] cursor-pointer" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#e82e78] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
              {cart.length}
            </span>
          )}
        </Link>
        <button className="text-[#F875AA] border border-default hover:bg-neutral-secondary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none">
          Masuk/Daftar
        </button>
      </div>
    </Navbar>
  );
}