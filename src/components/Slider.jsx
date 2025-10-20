import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

export default function Slider() {
  return (
    <div className="mt-5">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={3}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        loop={true}
      >
        {[1, 2, 3, 4].map((num) => (
          <SwiperSlide
            key={num}
            className="p-5 children:transition-all children:duration-500
            hover:children:ring-2 hover:children:ring-indigo-400 hover:children:ring-offset-4
          hover:children:ring-offset-slate-900"
          >
            <img
              src={`/img${num}.jpg`}
              alt={`slider image ${num}`}
              className="rounded-xl "
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
