const Navbar = () => {
  return (
    <nav className="flex w-full justify-between children:cursor-pointer ">
      <div className="flex items-center">
        <h1 className="flex items-center gap-1 md:gap-2 text-md md:text-2xl text-white mr-3 md:mr-5 font-extrabold">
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
        <ul className="flex gap-3 hover:children:text-hover children:px-2 children:py-1 children:rounded-md children:transition-colors">
          <li>Movies</li>
          <li>Tv Shows</li>
          <li>People</li>
          <li>More</li>
        </ul>
      </div>
      <div className="flex items-center gap-2 md:gap-5 children:transition-colors">
        <p className="p-3 hover:text-hover rounded-md">Login</p>
        <p className="text-xl bg-indigo-600 px-6 py-3 rounded-md hover:bg-indigo-700 ">
          Sign Up
        </p>
      </div>
    </nav>
  );
};

export default Navbar;
