import { BiSolidStar } from "react-icons/bi";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";

export default function MovieBox({
  id = 1,
  image = "/img1.jpg",
  title = "Star Wars 3",
  rating = 9.5,
}) {
  return (
    <Link to={`/moviepage/${id}`} style={{ all: "unset" }}>
      <div
        className="relative aspect-[2/3] rounded-lg overflow-hidden bg-slate-800 mb-4 transition-all duration-300
  hover:ring-2 hover:ring-indigo-400 hover:ring-offset-4 hover:ring-offset-slate-900 group"
      >
        {/* Movie Image */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-800/60 to-slate-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div
            className="bg-green-300 border-4 border-green-200 text-green-800 backdrop-blur-md p-5 rounded-full
            transform transition-all duration-300 ease-out
            translate-y-[+120%] opacity-0 pointer-events-none
            group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto overflow-hidden"
          >
            <FaPlay className="text-4xl" />
          </div>
        </div>

        {/* Overlay gradient + movie info */}
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 to-transparent p-3 flex flex-col justify-end z-30">
          <h2 className="text-white text-sm font-semibold mb-1">{title}</h2>
          <div className="flex items-center text-yellow-400 text-xs">
            <BiSolidStar />
            <BiSolidStar />
            <BiSolidStar />
            <BiSolidStar />
            <BiSolidStar />
            <span className="text-white ml-2">{rating}10</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
