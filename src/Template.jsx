import { Outlet } from "react-router-dom";
import NavbarComp from "./components/NavbarComp";
import AnnouncementBarComp from "./components/AnnouncementComp";
import CarouselComp from "./components/CarouselComp";
import FooterComp from "./components/FooterComp";
import AlertComp from "./components/AlertComp";
export default function Template() {
  return (
    <>
      <AnnouncementBarComp />
      <NavbarComp />
      <CarouselComp />
      <AlertComp />
      <Outlet />
      <FooterComp />
    </>
  );
}