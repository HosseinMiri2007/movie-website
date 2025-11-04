const BASE_URL = "https://moviesapi.ir/api/v1";

export const getMovies = (page = 1) =>
  fetch(`${BASE_URL}/movies?page=${page}`).then((res) => res.json());

export const searchMovies = (query, page = 1) =>
  fetch(`${BASE_URL}/movies?q=${query}&page=${page}`).then((res) => res.json());

export const getMovieById = (id) =>
  fetch(`${BASE_URL}/movies/${id}`).then((res) => res.json());

export const getGenres = () =>
  fetch(`${BASE_URL}/genres`).then((res) => res.json());

export const getMoviesByGenre = (genreId, page = 1) =>
  fetch(`${BASE_URL}/genres/${genreId}/movies?page=${page}`).then((res) =>
    res.json()
  );
