import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import App from "./App.jsx";
import MovieContextProvider from "./context/MoviesContext.jsx";

createRoot(document.getElementById("root")).render(
  <MovieContextProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </MovieContextProvider>
);
