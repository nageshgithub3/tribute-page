import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./components/About";
import Course from "./components/Course";
import Trainers from "./components/Trainers";
import Footer from "./components/Footer";
import Placements from "./components/Placements";

// ✅ Import AOS animation library
import AOS from "aos";
import "aos/dist/aos.css";
import Mentors from "./components/Mentors";

const App = () => {
  // ✅ Initialize AOS once when the app loads
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="font-sans bg-gray-50 text-gray-900">
      <Router>
        <Navbar />

        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />

          {/* Other Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/course" element={<Course />} />
          <Route path="/trainer" element={<Trainers />} />
          <Route path="/mentor" element={<Mentors />}/>
          <Route path="/placements" element={<Placements />} />
        </Routes>

        {/* ✅ Footer placed outside Routes to show on all pages */}
        <Footer />
      </Router>
    </div>
  );
};

export default App;
