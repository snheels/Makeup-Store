import {
  Footer,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
} from "flowbite-react";
import {
  BsDribbble,
  BsFacebook,
  BsGithub,
  BsInstagram,
  BsTwitter,
} from "react-icons/bs";
import logoYubi from "../assets/logo-yubi.png";

export default function FooterComp() {
  return (
    <Footer
      container
      className="bg-[#f875aa1c] text-gray-700 mt-10 px-8 py-6 w-full border-[#f875aa] border-opacity-20"
    >
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-4">
          <div className="col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <img
                src={logoYubi}
                alt="Logo Yu'bi"
                className="w-12 h-10 object-contain"
              />
              <span className="text-xl font-semibold text-[#f4799ed9]">
                Yu'bi
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed  ms-3">
              Glow different. Shine brighter. 💖 <br />
              Thank you for shopping with us! <br />
              Stay pretty, stay confident ✨
            </p>
          </div>
          <div className="col-span-1">
            <h3 className="text-[#F875AA] font-normal text-base mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#F875AA] text-sm transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#F875AA] text-sm transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#F875AA] text-sm transition-colors"
                >
                  New Arrivals
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#F875AA] text-sm transition-colors"
                >
                  Best Sellers
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-1">
            <h3 className="text-[#F875AA] font-normal text-base mb-3">
              Customer Service
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#F875AA] text-sm transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#F875AA] text-sm transition-colors"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-1">
            <h3 className="text-[#F875AA] font-normal text-base mb-3">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#F875AA] text-sm transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#F875AA] text-sm transition-colors"
                >
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <FooterDivider className="border-gray-300 my-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
          <FooterCopyright
            href="#"
            by="Yuha™. All rights reserved."
            year={2026}
            className="text-sm text-gray-600"
          />

          <div className="flex space-x-4">
            <FooterIcon
              href="#"
              icon={BsFacebook}
              className="text-gray-500 hover:text-[#F875AA] transition-colors"
              aria-label="Facebook"
            />
            <FooterIcon
              href="#"
              icon={BsInstagram}
              className="text-gray-500 hover:text-[#F875AA] transition-colors"
              aria-label="Instagram"
            />
            <FooterIcon
              href="#"
              icon={BsTwitter}
              className="text-gray-500 hover:text-[#F875AA] transition-colors"
              aria-label="Twitter"
            />
            <FooterIcon
              href="#"
              icon={BsGithub}
              className="text-gray-500 hover:text-[#F875AA] transition-colors"
              aria-label="Github"
            />
            <FooterIcon
              href="#"
              icon={BsDribbble}
              className="text-gray-500 hover:text-[#F875AA] transition-colors"
              aria-label="Dribbble"
            />
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-400">
            We accept: Visa, Mastercard, PayPal, and Bank Transfer
          </p>
        </div>
      </div>
    </Footer>
  );
}
