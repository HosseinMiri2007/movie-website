import { Link } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";

export default function GoBack() {
  return (
    <Link to={"/"}>
      <div
        className="relative ml-3 bg-gray-700 text-gray-200 p-3 rounded-md w-max hover:bg-gray-500 transition-colors
      after:content-['Go_back_to_Home'] after:absolute after:left-full after:top-1/2 after:-translate-y-1/2 after:ml-3
      after:px-2 after:py-1 after:text-lg after:text-white after:bg-gray-800 after:rounded-md after:opacity-0
      hover:after:opacity-100 after:transition-opacity after:duration-300 after:whitespace-nowrap
      mb-12 md:mb-0
      "
      >
        <BiArrowBack className="text-xl" />
      </div>
    </Link>
  );
}
