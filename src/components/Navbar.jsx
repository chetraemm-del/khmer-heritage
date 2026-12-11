import React from "react";
import logo from "../assets/logo.png";
import { MdClose, MdMenu } from "react-icons/md";

function Navbar() {
  const navLinks = [
    "ទំព័រដើម",
    "ប្រវត្តិសាស្ត្រ",
    "ប្រាសាទបុរាណ",
    "វប្បធម៌",
    "អត្ថបទ",
    "អំពីយើង",
  ];
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeLink, setActiveLink] = React.useState("ទំព័រដើម");

  return (
    <div className="relative">
      <nav className="flex items-center justify-between h-20 px-6 md:px-10 text-heritage-text">
        <div>
          <img src={logo} width={90} alt="Khmer Heritage" />
        </div>

        <ul className="hidden md:flex items-center gap-8 lg:gap-12 text-lg font-semibold">
          {navLinks.map((link, index) => (
            <li
              key={index}
              onClick={() => setActiveLink(link)}
              className={`cursor-pointer transition-colors duration-300 ${
                activeLink === link
                  ? "text-heritage-accent underline underline-offset-8"
                  : "text-heritage-text hover:text-heritage-accent"
              }`}
            >
              {link}
            </li>
          ))}
        </ul>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="text-heritage-text hover:text-heritage-accent text-2xl"
          >
            {isOpen ? <MdClose /> : <MdMenu />}
          </button>
        </div>
      </nav>

      <div
        className={`absolute top-full right-4 md:hidden z-50
            bg-heritage-bg shadow-lg rounded-lg
            transition-all duration-300 ease-out
            ${
              isOpen
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"
            }`}
      >
        <ul className="flex flex-col gap-6 p-6 text-heritage-text text-lg font-semibold">
          {navLinks.map((link, index) => (
            <li
              key={index}
              onClick={() => {
                setActiveLink(link);
                setIsOpen(false);
              }}
              className={`cursor-pointer transition-colors duration-300 ${
                activeLink === link
                  ? "text-heritage-accent underline underline-offset-8"
                  : "hover:text-heritage-accent"
              }`}
            >
              {link}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
