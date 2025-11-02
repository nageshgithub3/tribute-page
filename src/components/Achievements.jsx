import React, { useEffect } from "react";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBuilding,
  FaLaptopCode,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const Achievements = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const stats = [
    {
      icon: <FaUserGraduate className="text-blue-500 text-4xl" />,
      number: "30,000+",
      label: "Students Trained",
      animation: "fade-up",
    },
    {
      icon: <FaBuilding className="text-green-500 text-4xl" />,
      number: "2,000+",
      label: "Hiring Partners",
      animation: "fade-up",
    },
    {
      icon: <FaChalkboardTeacher className="text-yellow-500 text-4xl" />,
      number: "50+",
      label: "Expert Trainers",
      animation: "fade-up",
    },
    {
      icon: <FaLaptopCode className="text-purple-500 text-4xl" />,
      number: "5,000+",
      label: "Successful Placements",
      animation: "fade-up",
    },
  ];

  return (
    <section
      className="bg-white py-16 text-center"
      data-aos="fade-up"
      id="achievements"
    >
      <h2
        className="text-4xl font-bold text-gray-800 mb-10"
        data-aos="fade-down"
      >
        Our <span className="text-blue-600">Achievements</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300"
            data-aos={item.animation}
            data-aos-delay={index * 150}
          >
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h3 className="text-2xl font-bold text-gray-900">{item.number}</h3>
            <p className="text-gray-600 mt-2">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
