import React from "react";
import HeroSection from "../components/HeroSection";
import About from "../components/About";
import Course from "../components/Course";
import Trainers from "../components/Trainers";
import Achievements from "../components/Achievements";
import Placements from "../components/Placements";
import CSRSection from "../components/CSRSection";
import Testimonials from "../components/Testimonials";
import Mentors from "../components/Mentors";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <About />
      <Course />
      <Trainers />
      <Mentors />
      <Achievements />
      <CSRSection />
      <Placements />
      <Testimonials />
    
    </div>
  );
};

export default Home;
