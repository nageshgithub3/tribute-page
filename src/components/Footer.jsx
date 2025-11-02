import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <footer
      className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300 py-12 px-6 md:px-20"
      data-aos="fade-up"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">

        {/* --- Column 1: About --- */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">TAP Academy</h2>
          <p className="text-gray-400 leading-relaxed text-sm md:text-base">
            Empowering students through interactive coding education and career transformation.
            <br /> <span className="text-blue-400 font-semibold">Learn. Build. Get Hired.</span>
          </p>
        </div>

        {/* --- Column 2: Quick Links --- */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm md:text-base">
            <li>
              <a href="/" className="hover:text-blue-400 hover:pl-2 transition-all duration-300">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-blue-400 hover:pl-2 transition-all duration-300">
                About Us
              </a>
            </li>
            <li>
              <a href="/course" className="hover:text-blue-400 hover:pl-2 transition-all duration-300">
                Courses
              </a>
            </li>
            <li>
              <a
                href="https://thetapacademy.com/contact"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-400 hover:pl-2 transition-all duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* --- Column 3: Social Links --- */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-6">
            {[
              {
                icon: <FaFacebookF />,
                link: "https://www.facebook.com/thetapacademy",
                color: "hover:text-blue-500",
              },
              {
                icon: <FaLinkedinIn />,
                link: "https://www.linkedin.com/company/thetapacademy/",
                color: "hover:text-blue-400",
              },
              {
                icon: <FaInstagram />,
                link: "https://www.instagram.com/tapacademy.online/",
                color: "hover:text-pink-500",
              },
              {
                icon: <FaYoutube />,
                link: "https://www.youtube.com/@TAPACADEMY",
                color: "hover:text-red-500",
              },
            ].map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                className={`${social.color} text-xl p-2 rounded-full transition-all duration-300 hover:scale-125 hover:shadow-lg hover:shadow-blue-500/20`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* --- Divider Line --- */}
      <div className="mt-10 h-[1px] bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>

      {/* --- Bottom Text --- */}
      <div className="mt-6 text-center text-sm text-gray-500 tracking-wide">
        © {new Date().getFullYear()} Tap Academy — Crafted with 💙 by <span className="text-blue-400">Nagesh</span>.
        <br />
        All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
