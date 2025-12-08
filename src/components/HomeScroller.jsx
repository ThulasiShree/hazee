import React from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import img1 from '../assets/Home/scroll1.png';
import img2 from '../assets/Home/scroll1.png';
import img3 from '../assets/Home/scroll1.png';
import img4 from '../assets/Home/scroll1.png';
import img5 from '../assets/Home/scroll1.png';
import img6 from '../assets/Home/scroll1.png';
import img7 from '../assets/Home/scroll1.png';
import img8 from '../assets/Home/scroll1.png';

export default function HomeScroller() {
  const [sliderRef] = useKeenSlider({
    loop: true,
    renderMode: "performance",
    drag: false,
    slides: {
      perView: 2.5,
      spacing: 10,
    },
    breakpoints: {
      "(min-width: 640px)": { slides: { perView: 3.5, spacing: 10 } },
      "(min-width: 768px)": { slides: { perView: 4.5, spacing: 12 } },
      "(min-width: 1024px)": { slides: { perView: 6.5, spacing: 15 } },
    },
    created(slider) {
      const autoMove = () => {
        slider.moveToIdx(slider.track.details.abs + 1, true, {
          duration: 2500,
          easing: (t) => t,
        });
      };
      slider.on("animationEnded", autoMove);
      autoMove();
    },
  });

  const images = [img1, img2, img3, img4, img5, img6, img7, img8];

  return (
    <div className="w-full overflow-hidden py-6">
      <div ref={sliderRef} className="keen-slider pr-6">
        {images.map((src, index) => (
          <div
            key={index}
            className={`keen-slider__slide flex justify-center items-center ${
              index % 2 === 0 ? "-mt-4 sm:-mt-6" : "mt-4 sm:mt-6"
            }`}
          >
            <img
              src={src}
              alt="scroll-img"
              className="w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 object-cover border-2 rounded-xl shadow-lg transition-all duration-300 hover:rotate-3 hover:border-pink-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
