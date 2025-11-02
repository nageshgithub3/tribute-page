import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import founderImg from "../assets/founder.png";
import cofounderImg from "../assets/cofounder.png";

const About = () => {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [offsetY, setOffsetY] = useState(0); // For parallax

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    AOS.init({ duration: 1000, once: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const founderTimeline = [
    { year: "2019", text: "Started competitive programming journey." },
    { year: "2020", text: "Began mentoring and teaching students." },
    { year: "2021", text: "Founded TAP Academy." },
    { year: "2023", text: "Helped 30,000+ learners grow their tech skills." },
    { year: "2025", text: "Continuing to inspire future developers." },
  ];

  const cofounderTimeline = [
    { year: "2018", text: "Started as a Technical Trainer." },
    { year: "2020", text: "Joined Rooman Technologies as SME." },
    { year: "2021", text: "Became Co-Founder at TAP Academy." },
    { year: "2023", text: "Managed training operations & partnerships." },
    { year: "2025", text: "Leading TAP Academy’s innovation team." },
  ];

  const Timeline = ({ data }) => (
    <div className="overflow-x-auto mt-10 scrollbar-hide" data-aos="fade-up">
      <div className="flex space-x-6 px-6 md:px-12">
        {data.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelectedYear(item.year)}
            className={`relative min-w-[220px] md:min-w-[250px] cursor-pointer rounded-2xl p-5 transition-all duration-500 shadow-md border backdrop-blur-xl
              ${
                selectedYear === item.year
                  ? "bg-gradient-to-r from-blue-600/60 to-blue-400/60 text-white border-blue-400 scale-105"
                  : "bg-white/20 text-gray-900 border-gray-200/40 hover:shadow-lg hover:scale-105"
              }`}
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <h3 className="font-bold text-xl">{item.year}</h3>
            <p className="mt-2 text-sm">{item.text}</p>
            <span
              className={`absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full ${
                selectedYear === item.year ? "bg-blue-500" : "bg-gray-300"
              }`}
            ></span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      className="relative text-center px-6 md:px-16 py-20 overflow-hidden"
      id="about"
    >
      {/* 🌌 Parallax Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(to bottom right, #dbeafe, #fdfdfd, #e0f2fe)",
          transform: `translateY(${offsetY * 0.3}px)`,
          transition: "transform 0.2s ease-out",
        }}
      ></div>

      {/* ✨ Floating Particles */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-blue-400/30 rounded-full blur-md animate-float z-0"
          style={{
            width: `${Math.random() * 10 + 6}px`,
            height: `${Math.random() * 10 + 6}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 10 + 6}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        ></div>
      ))}

      <div className="relative z-10">
        <h2
          className="text-4xl md:text-5xl font-extrabold mb-14 text-gray-900"
          data-aos="fade-down"
        >
          Meet Our{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Founders
          </span>
        </h2>

        {/* Founders Section */}
        <div
          className="flex flex-col md:flex-row justify-center items-center gap-16"
          data-aos="fade-up"
        >
          {/* Founder */}
          <div
            onClick={() => {
              setSelectedPerson("founder");
              setSelectedYear(null);
            }}
            className={`group relative p-6 rounded-3xl backdrop-blur-xl bg-white/20 border border-white/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 cursor-pointer
          ${
            selectedPerson === "founder"
              ? "bg-gradient-to-br from-blue-500/40 to-blue-300/30 ring-4 ring-blue-400/50"
              : ""
          }`}
            data-aos="zoom-in"
          >
            <img
              src={founderImg}
              alt="Founder"
              className="w-56 h-56 object-cover rounded-full shadow-lg border-4 border-blue-400 group-hover:shadow-blue-400/40"
              data-aos="fade-right"
            />
            <h3 className="mt-6 text-2xl font-semibold text-gray-800">
              Rohit Ravinder
            </h3>
            <p className="text-blue-600 font-medium">CEO & Founder</p>
          </div>

          {/* Co-Founder */}
          <div
            onClick={() => {
              setSelectedPerson("cofounder");
              setSelectedYear(null);
            }}
            className={`group relative p-6 rounded-3xl backdrop-blur-xl bg-white/20 border border-white/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/30 cursor-pointer
          ${
            selectedPerson === "cofounder"
              ? "bg-gradient-to-br from-green-500/40 to-green-300/30 ring-4 ring-green-400/50"
              : ""
          }`}
            data-aos="zoom-in"
          >
            <img
              src={cofounderImg}
              alt="Co-Founder"
              className="w-56 h-56 object-cover rounded-full shadow-lg border-4 border-green-400 group-hover:shadow-green-400/40"
              data-aos="fade-left"
            />
            <h3 className="mt-6 text-2xl font-semibold text-gray-800">
              Somanna M G
            </h3>
            <p className="text-green-600 font-medium">Director & Co-Founder</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-16" data-aos="fade-up" data-aos-delay="200">
          {selectedPerson === "founder" && <Timeline data={founderTimeline} />}
          {selectedPerson === "cofounder" && (
            <Timeline data={cofounderTimeline} />
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
