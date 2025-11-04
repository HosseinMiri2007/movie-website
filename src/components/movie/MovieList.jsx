import { useEffect, useState } from "react";
import CatSlider from "../slider/CatSlider";
import { IoOptionsOutline } from "react-icons/io5";

export default function MovieList({
  title = "Title",
  options = [],
  movies = [],
}) {
  const [optionsStatus, setOptionsStatus] = useState(false);
  const [activeOption, setActiveOption] = useState(options[0]?.id || null);
  const [filteredMovies, setFilteredMovies] = useState([]);

  const activeGenre = options.find((opt) => opt.id === activeOption).genre;

  useEffect(() => {
    if (!activeGenre) return;
    const filtered = movies.filter((movie) =>
      movie.genres?.includes(activeGenre)
    );
    setFilteredMovies(filtered);
  }, [activeGenre, movies]);

  function toggleActiveOption(optionId) {
    setActiveOption(optionId);
  }

  return (
    <div className="container">
      <div className="relative flex items-center justify-between border-b pb-7 mb-7 border-indigo-400">
        <h2 className="text-4xl">{title}</h2>

        <IoOptionsOutline
          className="md:hidden text-3xl"
          onClick={() => setOptionsStatus((prevOpt) => !prevOpt)}
        />

        <div
          className={`absolute top-12 right-0 md:static 
             ${optionsStatus ? "flex" : "hidden"}
             md:flex
             flex-col md:flex-row items-center gap-1
             border border-indigo-400 rounded-md p-2 bg-slate-900
             hover:children:text-hover children:transition-all children:cursor-pointer z-50
             children:px-2 children:py-1 children:rounded-md`}
        >
          {options.map((item, index) => (
            <h2
              key={index}
              onClick={() => toggleActiveOption(item.id)}
              className={`transition-all duration-200 ${
                activeOption === item.id
                  ? "text-green-300 bg-slate-700"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {item.genre}
            </h2>
          ))}
        </div>
      </div>

      <CatSlider movies={filteredMovies} />
    </div>
  );
}
