import { FaGithub } from "react-icons/fa";
import { BsInstagram, BsTelegram, BsYoutube } from "react-icons/bs";

const FollowUs = () => {
  return (
    <div className="flex items-center gap-5 justify-center md:justify-end mt-5">
      <span>Follow Us:</span>
      <ul className="flex items-center gap-3 hover:children:text-indigo-400 children:transition-colors">
        <li className="after:content-[youtube]">
          <a href="#">
            <BsYoutube />
          </a>
        </li>
        <li>
          <a href="#">
            <BsInstagram />
          </a>
        </li>
        <li>
          <a href="#">
            <BsTelegram />
          </a>
        </li>
        <li>
          <a href="#">
            <FaGithub />
          </a>
        </li>
      </ul>
    </div>
  );
};

export default FollowUs;
