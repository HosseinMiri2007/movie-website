import { useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { MovieContext } from "../context/MoviesContext";
import GoBack from "../components/GoBack";

export default function MoviePage() {
  const { id } = useParams();
  const { selectedMovie, fetchMovieDetails, loading } =
    useContext(MovieContext);

  useEffect(() => {
    fetchMovieDetails(id);
  }, [id]);

  if (loading || !selectedMovie) {
    return (
      <div className="flex-col gap-4 w-full min-h-screen flex items-center justify-center">
        <div className="w-28 h-28 border-8 text-blue-400 text-4xl animate-spin border-gray-300 flex items-center justify-center border-t-blue-400 rounded-full">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            height="1em"
            width="1em"
            className="animate-ping"
          >
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"></path>
          </svg>
        </div>
        <p className="text-6xl">Loading</p>
      </div>
    );
  }

  const {
    title,
    poster,
    year,
    rated,
    released,
    runtime,
    director,
    writer,
    actors,
    plot,
    country,
    awards,
    metascore,
    imdb_rating,
    imdb_votes,
    genres,
    images,
  } = selectedMovie;

  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen px-4 py-10 text-center md:text-start">
      <GoBack/>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
        {/* Poster */}
        <div className="md:col-span-1 flex justify-center  p-8 rounded-xl bg-white/10 backdrop-blur-md shadow-lg">
          <img
            src={poster}
            alt={title}
            className="rounded-lg shadow-lg w-full"
          />
        </div>

        {/* Details */}
        <div className="md:col-span-2 space-y-4 p-6 rounded-xl bg-white/10 backdrop-blur-md shadow-lg">
          <div className="md:col-span-2 space-y-4 rounded-lg backdrop-blur-3xl backdrop-opacity-10">
            <h1 className="text-4xl font-bold text-indigo-300">{title}</h1>
            <p className="text-gray-300 italic">{plot}</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-400">
              <div>
                <span className="font-semibold text-white">Year:</span> {year}
              </div>
              <div>
                <span className="font-semibold text-white">Rated:</span> {rated}
              </div>
              <div>
                <span className="font-semibold text-white">Released:</span>{" "}
                {released}
              </div>
              <div>
                <span className="font-semibold text-white">Runtime:</span>{" "}
                {runtime}
              </div>
              <div>
                <span className="font-semibold text-white">Country:</span>{" "}
                {country}
              </div>
              <div>
                <span className="font-semibold text-white">Genres:</span>{" "}
                {genres.join(", ")}
              </div>
            </div>

            <div className="text-sm text-gray-300 space-y-1">
              <p>
                <span className="font-semibold text-white">Director:</span>{" "}
                {director}
              </p>
              <p>
                <span className="font-semibold text-white">Writer:</span>{" "}
                {writer}
              </p>
              <p>
                <span className="font-semibold text-white">Actors:</span>{" "}
                {actors}
              </p>
              <p>
                <span className="font-semibold text-white">Awards:</span>{" "}
                {awards}
              </p>
              <p>
                <span className="font-semibold text-white">Metascore:</span>{" "}
                {metascore}
              </p>
              <p>
                <span className="font-semibold text-white">IMDb:</span> ⭐{" "}
                {imdb_rating} ({imdb_votes})
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Screenshots */}
      {images?.length > 0 && (
        <div className="container mt-12 mx-auto">
          <h2 className="text-2xl font-semibold text-indigo-300 mb-4">
            Screenshots
          </h2>
          <div className="p-6 rounded-xl bg-white/10 backdrop-blur-md shadow-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Screenshot ${index + 1}`}
                  className="rounded-md shadow-md hover:scale-105 transition-transform duration-300"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
