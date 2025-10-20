import { BiSearch } from "react-icons/bi";

export default function SearchForm() {
  return (
    <form
      className="relative w-full max-w-full flex items-center justify-between text-md mt-12 p-3 px-6
      bg-slate-800 placeholder:text-gray-500 rounded-full
        transition-all duration-200
        focus-within:ring-2 focus-within:ring-indigo-400 focus-within:ring-offset-4
        focus-within:ring-offset-slate-900
     "
    >
      <input
        type="text"
        placeholder="serach for the movies or actors or anything..."
        className="w-full bg-transparent"
      />
      <div className="absolute right-3 translate-y-0 hover:bg-gray-700 p-2 rounded-full children:cursor-pointer">
        <BiSearch fontSize={24} />
      </div>
    </form>
  );
}
