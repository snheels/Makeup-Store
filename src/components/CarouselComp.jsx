import { Carousel } from "flowbite-react";
import DiorImg from "../assets/dior.jpg";
import BnbImg from "../assets/bnb.webp";
import ClioImg from "../assets/clio.jpeg";
import YslImg from "../assets/ysl.webp"

export default function CarouselComp() {
  return (
    <div className="h-56 sm:h-64 xl:h-80 2xl:h-96">
      <Carousel>
        <img src={BnbImg} alt="..." />
        <img src={YslImg} alt="..." />
        <img src={DiorImg} alt="..." />
        <img src={ClioImg} alt="..." />
      </Carousel>
    </div>
  );
}
