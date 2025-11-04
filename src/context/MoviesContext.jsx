import { createContext, useEffect, useState } from "react";
import {
  getMovies,
  searchMovies,
  getMovieById,
  getGenres,
  getMoviesByGenre,
} from "./MovieService";

const MovieContext = createContext();

export default function MovieContextProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    fetchAllMovies();
  },[])

  const fetchAllMovies = async (page = 1) => {
    setLoading(true);
    const data = await getMovies(page);
    setMovies(data.data || []);
    setLoading(false);
  };


  const search = async (query, page = 1) => {
    setLoading(true);
    const data = await searchMovies(query, page);
    setMovies(data.data || []);
    setLoading(false);
  };

  const fetchMovieDetails = async (id) => {
    setLoading(true);
    const data = await getMovieById(id);
    setSelectedMovie(data);
    setLoading(false);
  };

  const fetchGenres = async () => {
    const data = await getGenres();
    setGenres(data);
  };

  const fetchByGenre = async (genreId, page = 1) => {
    setLoading(true);
    const data = await getMoviesByGenre(genreId, page);
    setMovies(data.data || []);
    setLoading(false);
    console.log("movies by genere are =>",movies);
    console.log("the movies by genre function are =>",movies)
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        genres,
        selectedMovie,
        loading,
        fetchAllMovies,
        search,
        fetchMovieDetails,
        fetchGenres,
        fetchByGenre,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export { MovieContext };
