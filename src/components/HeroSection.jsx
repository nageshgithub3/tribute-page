import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import heroImage from "../assets/tap_hero.png";

const HeroSection = () => {
  const quotes = [
    "True legends never die — they live on through the lives they’ve touched and the change they’ve inspired.",
    "They didn’t just dream — they built a path for others to walk on. That’s the mark of a true hero.",
    "The greatest tribute you can give is to live by the lessons they left behind.",
    "Some souls are born to light the way — their brilliance remains long after they’ve gone.",
    "Greatness isn’t measured by fame, but by the courage to inspire others even in silence.",
    "They planted seeds of knowledge, and today, we stand tall as their legacy.",
    "Their impact isn’t measured in years — but in the countless lives they transformed.",
    "Some teachers open books, but the greatest ones open minds and hearts.",
    "When passion meets purpose, legends like them are born.",
    "They didn’t just teach us to code — they taught us to believe in ourselves.",
  ];

  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
        setFade(true);
      }, 500);
    }, 3500); // every 3.5 seconds

    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <section
      className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-20 
      bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden min-h-[90vh]"
      id="hero"
      data-aos="fade-up"
    >
      {/* Left Content */}
      <div className="max-w-xl" data-aos="fade-right">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Honoring <span className="text-blue-400">Tap Academy</span>
        </h1>

        {/* Smooth Animated Quotes */}
        <p
          key={currentQuoteIndex}
          className={`text-lg md:text-xl text-gray-300 italic mb-8 transition-opacity duration-700 ${
            fade ? "opacity-100" : "opacity-0"
          }`}
          data-aos="fade-up"
        >
          {quotes[currentQuoteIndex]}
        </p>

        <button
          onClick={() =>
            window.open("https://thetapacademy.com/about-us", "_blank")
          }
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 
          rounded-lg shadow-md hover:shadow-lg transition-transform duration-300 hover:scale-105"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          Learn More
        </button>
      </div>

      {/* Right Side Image */}
      <div
        className="mt-10 md:mt-0"
        data-aos="fade-left"
        data-aos-delay="300"
      >
        <img
          src={heroImage}
          alt="Tap Academy Tribute"
          className="w-full md:w-[900px] rounded-2xl shadow-2xl hover:scale-105 transition duration-500"
        />
      </div>
    </section>
  );
};

export default HeroSection;
