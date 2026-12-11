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
    <header className="relative z-50 bg-heritage-bg/95">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10 text-heritage-text">
        <a href="#" aria-label="Khmer Heritage home" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="Khmer Heritage"
            className="h-auto w-28 sm:w-36 lg:w-40"
          />
        </a>

        <ul className="hidden lg:flex items-center gap-6 xl:gap-10 text-base xl:text-lg font-semibold">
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

        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full text-heritage-text text-3xl transition-colors hover:bg-heritage-accent/10 hover:text-heritage-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-heritage-accent"
          >
            {isOpen ? <MdClose /> : <MdMenu />}
          </button>
        </div>
      </nav>

      <div
        className={`absolute inset-x-4 top-[calc(100%-0.5rem)] z-50 lg:hidden
            bg-heritage-bg shadow-xl border border-heritage-primary/10 rounded-xl
            sm:left-auto sm:right-6 sm:w-80
            transition-all duration-300 ease-out
            ${
              isOpen
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"
            }`}
      >
        <ul className="flex flex-col p-3 text-heritage-text text-base font-semibold">
          {navLinks.map((link, index) => (
            <li
              key={index}
              onClick={() => {
                setActiveLink(link);
                setIsOpen(false);
              }}
              className={`cursor-pointer rounded-lg px-4 py-3 transition-colors duration-300 ${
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
    </header>
  );
}

export default Navbar;
