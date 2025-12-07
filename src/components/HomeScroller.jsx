import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Banner1 from '../assets/Home/scroll1.png';
import Banner2 from '../assets/Home/scroll1.png';
import Banner3 from '../assets/Home/scroll1.png';
import Banner4 from '../assets/Home/scroll1.png';
import Banner5 from '../assets/Home/scroll1.png';
import { useEffect } from "react";


export default function HomeScroller() {
  let timer;
  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    slides: { perView: 4, spacing: 20 },
    breakpoints: {
      "(max-width: 768px)": {
        slides: { perView: 2, spacing: 12 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 4, spacing: 20 },
      },
    },
  });

  // Auto-scroll animation
  useEffect(() => {
    if (!slider) return;
    let scroll = 0;

    const animate = () => {
      scroll += 0.5; // Adjust speed here
      slider.current.scrollToOffset(scroll);
      timer = requestAnimationFrame(animate);
    };
    animate();

    return () => cancelAnimationFrame(timer);
  }, [slider]);

  const images = [Banner1, Banner2, Banner3, Banner4, Banner5];

  return (
    <section className="py-16 bg-gray-100">
      <div ref={sliderRef} className="keen-slider">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="keen-slider__slide flex items-center justify-center"
          >
            <img
              src={img}
              alt={`banner-${idx}`}
              className={`
                w-48 h-32 sm:w-56 sm:h-36 md:w-52 md:h-40 object-cover rounded-xl shadow-lg 
                transition-transform duration-500
                ${idx % 2 === 0 ? "translate-y-0" : "-translate-y-4"}
                hover:scale-105 hover:shadow-2xl
              `}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
