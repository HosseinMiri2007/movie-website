import FollowUs from "../FollowUs";
import SearchForm from "../SearchForm";
import Navbar from "./Navbar";
import Slider from "../Slider";
import headerBG from "/jake-hills-23LET4Hxj_U-unsplash.jpg";

const Header = () => {
  return (
    <header
      className="relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(99, 102, 241, 0.1), rgba(99, 102, 241, 0.4)), url(${headerBG})`,
      }}
    >
      <div className="container mx-auto p-12">
        <Navbar />
        <SearchForm />
        <FollowUs />
        <Slider />
      </div>
    </header>
  );
};

export default Header;
