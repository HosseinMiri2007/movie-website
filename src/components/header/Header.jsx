import FollowUs from "../FollowUs";
import SearchForm from "../SearchForm";
import Navbar from "./Navbar";
import HeaderSlider from "../slider/HeaderSlider";
import { useContext, useEffect, useState } from "react";
import { MovieContext } from "../../context/MoviesContext";

const Header = () => {
  const { movies, loading } = useContext(MovieContext);
  const [topMovies, setTopMovies] = useState([]);
  useEffect(() => {
    if (movies.length > 0) {
      setTopMovies(movies.slice(0, 6));
    }
  }, [movies]);

  return (
    <header>
      <div className="md:container mx-auto md:py-5 md:p-12 md:px-3">
        <Navbar />
        <div className="px-5 md:px-0">
          <SearchForm />
          <FollowUs />
          {!loading && movies.length > 0 ? (
            <HeaderSlider movies={topMovies} />
          ) : (
            <div className="flex-col gap-4 w-full flex items-center justify-center">
              Loading
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
