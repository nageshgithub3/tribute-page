import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/tapacademy.svg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-gray-900 text-white shadow-md py-4 px-8 flex items-center justify-between relative">
        {/* Left side - Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <img src={logo} alt="Tap Academy" className="w-10 h-10 rounded-full" />
          <h2 className="text-xl font-bold tracking-wide">TRIBUTE PAGE</h2>
        </div>

        {/* Normal center menu (hidden when sidebar open) */}
        <ul className="hidden md:flex flex-1 justify-center gap-20 text-lg font-medium">
          <li>
            <Link to="/" className="hover:text-blue-400 transition duration-300">
              Home
            </Link>
          </li>
          <li>
            <Link to="/course" className="hover:text-blue-400 transition duration-300">
              Courses
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-400 transition duration-300">
              Founders
            </Link>
          </li>
          <li>
            <Link to="/trainer" className="hover:text-blue-400 transition duration-300">
              Trainers
            </Link>
          </li>
          <li>
            <Link to="/mentor" className="hover:text-blue-400 transition duration-300">
              Mentors
            </Link>
          </li>
          <li>
            <Link to="/placements" className="hover:text-blue-400 transition duration-300">
              Placements
            </Link>
          </li>
          <li>
            <a
              href="https://learn.thetapacademy.com/learn/account/signup?"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-400 transition duration-300"
            >
              Sign Up
            </a>
          </li>
          <li>
            <a
              href="https://tai.thetapacademy.com/loginEmail"
              target="_blank"
              rel="noreferrer"
              className="hover:text-yellow-400 transition duration-300"
            >
              Login
            </a>
          </li>
        </ul>
      </nav>

      {/* Right-side Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-gray-900 text-white shadow-2xl transform ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-500 ease-in-out z-50`}
      >
        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-700">
          <h3 className="text-xl font-semibold">Navigation</h3>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-gray-400 hover:text-red-400 text-2xl font-bold"
          >
            ✕
          </button>
        </div>

        <ul className="flex flex-col gap-6 mt-8 text-lg px-6 font-medium">
          <li>
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition duration-300"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/course"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition duration-300"
            >
              Courses
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition duration-300"
            >
              Founders
            </Link>
          </li>
          <li>
            <Link
              to="/trainer"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition duration-300"
            >
              Trainers
            </Link>
          </li>
          <li>
            <Link
              to="/mentor"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition duration-300"
            >
              Mentors
            </Link>
          </li>
          <li>
            <Link
              to="/placements"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-400 transition duration-300"
            >
              Placements
            </Link>
          </li>
          <li>
            <a
              href="https://learn.thetapacademy.com/learn/account/signup?"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-400 transition duration-300"
            >
              Sign Up
            </a>
          </li>
          <li>
            <a
              href="https://tai.thetapacademy.com/loginEmail"
              target="_blank"
              rel="noreferrer"
              className="hover:text-yellow-400 transition duration-300"
            >
              Login
            </a>
          </li>
        </ul>
      </div>

      {/* Overlay Background */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-500"
        ></div>
      )}
    </>
  );
};

export default Navbar;
