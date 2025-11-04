import { BiMenu, BiX } from "react-icons/bi";
import { useState } from "react";

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <nav className="p-4 md:p-0 md:mt-5 flex w-full justify-between items-center bg-slate-800 md:bg-transparent transition-all duration-300">
      <div className="flex items-center gap-5">
        {/* Logo */}
        <h1 className="flex items-center gap-1 md:gap-2 text-2xl md:text-3xl text-white font-extrabold">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            className="w-8 h-8"
          >
            <circle cx="50" cy="50" r="40" fill="yellow" />
            <circle cx="50" cy="50" r="10" fill="black" />
            <circle cx="50" cy="25" r="5" fill="black" />
            <circle cx="75" cy="50" r="5" fill="black" />
            <circle cx="50" cy="75" r="5" fill="black" />
            <circle cx="25" cy="50" r="5" fill="black" />
            <path d="M60 50 L70 55 L60 60 Z" fill="yellow" />
            <path
              d="M80 80 C85 85, 90 90, 95 95"
              stroke="yellow"
              strokeWidth="5"
              fill="none"
            />
          </svg>
          <span>
            Miri<span className="text-indigo-400">Movies</span>
          </span>
        </h1>

        {/* Desktop nav items */}
        <ul className="hidden md:flex gap-3 hover:children:text-hover children:px-2 children:py-1 children:rounded-md children:transition-colors">
          <li>Movies</li>
          <li>Tv Shows</li>
          <li>People</li>
          <li>More</li>
        </ul>

        {/* Desktop login/signup */}
      </div>
      <div className="hidden md:flex items-center gap-2 md:gap-5 children:cursor-pointer">
        <p className="p-3 hover:text-hover rounded-md">Login</p>
        <p className="text-xl bg-indigo-600 px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors">
          Sign Up
        </p>
      </div>

      {/* Hamburger icon for mobile */}
      <div
        className="md:hidden text-[35px] text-white hover:bg-gray-700 p-3 rounded-full cursor-pointer"
        onClick={() => setNavOpen(!navOpen)}
      >
        {navOpen ? <BiX /> : <BiMenu />}
      </div>

      {/* Mobile menu: nav items + login/signup */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full z-50 bg-slate-800 
          border-1 border-slate-700 text-white
          flex flex-col items-center gap-6 py-8
          transition-all duration-500 ease-in-out transform
          ${
            navOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-[120%] opacity-0 pointer-events-none"
          }
          

          `}
      >
        {/* Nav items */}
        <ul
          className="flex flex-col w-full items-center gap-5 px-5 text-lg hover:children:text-indigo-400 children:transition-all 
          children:w-full children:text-center children:p-3 hover:children:bg-gray-700 children:rounded-md"
        >
          <li>Movies</li>
          <li>Tv Shows</li>
          <li>People</li>
          <li>More</li>
        </ul>

        {/* Login / Sign Up */}
        <div className="flex justify-center items-center w-full gap-8 mt-4 py-12 children:cursor-pointer border-t-2 border-indigo-400 children:transition-all">
          <p className="p-3 hover:text-indigo-400 hover:bg-gray-700 rounded-md">
            Login
          </p>
          <p className="text-lg bg-indigo-600 px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors">
            Sign Up
          </p>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
