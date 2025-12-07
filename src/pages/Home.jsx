import BannerImg from '../assets/Banner.png'
import '../app.css';
import { useState, useEffect } from 'react';
import HomeScroller from '../components/HomeScroller';

export default function Home() {
  const [activeButton, setActiveButton] = useState(null);
  const [animate, setAnimate] = useState(false);

  // Trigger fade-in animation after component mounts
  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section
        className="relative w-full min-h-screen bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${BannerImg})` }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center px-6 sm:px-12 max-w-4xl py-16 sm:py-20 md:py-24">

          {/* HEADING */}
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-4xl font-bold text-gray-700 leading-snug sm:leading-tight transition-all duration-1000 ease-out 
            ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}
          >
            Innovating the Future with Smart Software & Reliable Security Hardware
          </h1>

          {/* PARAGRAPH */}
          <p
            className={`text-gray-500 mt-6 sm:mt-8 text-base sm:text-lg md:text-lg leading-relaxed transition-all duration-1000 ease-out delay-200
            ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}
          >
            From advanced surveillance systems to intelligent software - we deliver end-to-end <br />
            technology solutions for your business
          </p>

          {/* BUTTONS */}
          <div
            className={`mt-10 sm:mt-12 flex flex-col sm:flex-row gap-10 justify-center transition-all duration-1000 ease-out delay-400
            ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            {/* SOFTWARE BUTTON */}
            <button
              onClick={() => setActiveButton("software")}
              className={`
              px-8 py-4 sm:py-5 rounded-3xl font-semibold border-2 border-gray-700 transition-all duration-300
              ${activeButton === "software"
                  ? "bg-green-500 text-white border-green-500 shadow-[0_2px_4px_rgba(0,0,0,0.2),0_4px_8px_rgba(0,0,0,0.15),0_6px_12px_rgba(0,0,0,0.1),0_8px_20px_rgba(0,0,0,0.05)]"
                  : "bg-gray-800 text-gray-200 border-gray-700 shadow-[0_2px_4px_rgba(0,0,0,0.15),0_4px_6px_rgba(0,0,0,0.1),0_6px_10px_rgba(0,0,0,0.05),0_8px_15px_rgba(0,0,0,0.03)] hover:bg-gray-700 hover:text-white hover:shadow-[0_4px_6px_rgba(0,0,0,0.25),0_6px_12px_rgba(0,0,0,0.2),0_8px_16px_rgba(0,0,0,0.15),0_10px_25px_rgba(0,0,0,0.1)]"
                }
            `}
            >
              Explorer Software Solution
            </button>

            {/* SECURITY BUTTON */}
            <button
              onClick={() => setActiveButton("security")}
              className={`
              px-8 py-4 sm:py-5 rounded-3xl font-semibold border-2 border-gray-700 transition-all duration-300
              ${activeButton === "security"
                  ? "bg-green-500 text-white border-green-500 shadow-[0_2px_4px_rgba(0,0,0,0.2),0_4px_8px_rgba(0,0,0,0.15),0_6px_12px_rgba(0,0,0,0.1),0_8px_20px_rgba(0,0,0,0.05)]"
                  : "bg-gray-800 text-gray-200 border-gray-700 shadow-[0_2px_4px_rgba(0,0,0,0.15),0_4px_6px_rgba(0,0,0,0.1),0_6px_10px_rgba(0,0,0,0.05),0_8px_15px_rgba(0,0,0,0.03)] hover:bg-gray-700 hover:text-white hover:shadow-[0_4px_6px_rgba(0,0,0,0.25),0_6px_12px_rgba(0,0,0,0.2),0_8px_16px_rgba(0,0,0,0.15),0_10px_25px_rgba(0,0,0,0.1)]"
                }
            `}
            >
              Explorer Security Solution
            </button>
          </div>
        </div>
      </section>
      <section>
        <HomeScroller />
      </section>
    </>
  );
}
