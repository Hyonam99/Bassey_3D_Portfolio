import { useState } from "react";
import { Link } from "react-router-dom";
import { styles } from "../styles";
import { navLinks } from "../constants/mocked-data";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [active, setactive] = useState("");
  const [toggle, setToggle] = useState(false);

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-5 sticky top-0 z-20 bg-primary`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setactive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="" width={48} height={48} className="w-12 h-12 object-contain" />
          <p className="text-white flex font-bold text-[18px] cursor-pointer">
            Hyonam Bassey
          </p>
        </Link>

        <ul className="list-none md:flex flex-row hidden gap-7">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-white" : "text-secondary"
              } text-[18px] cursor-pointer font-medium hover:text-white`}
              onClick={() => {
                setactive(link.title);
              }}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>

        <div className="md:hidden flex flex-1 justify-end items-center">
          <button
            type="button"
            aria-label={toggle ? "Close menu" : "Open menu"}
            aria-expanded={toggle}
            aria-controls="mobile-menu"
            className="w-[28px] h-[28px] cursor-pointer"
            onClick={() => {
              setToggle((prev) => !prev);
            }}
          >
            <img
              src={toggle ? close : menu}
              alt=""
              className="w-full h-full object-contain"
            />
          </button>

          <div
            id="mobile-menu"
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[200px] max-w-[260px] z-10 rounded-xl`}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title ? "text-white" : "text-secondary"
                  } text-[16px] cursor-pointer font-medium font-poppins`}
                  onClick={() => {
                    setactive(link.title);
                    setToggle((prev) => !prev);
                  }}
                >
                  <a href={`#${link.id}`}>{link.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
