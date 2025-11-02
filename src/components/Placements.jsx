import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const PlacementSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const logos = [
    "https://logo.clearbit.com/cognizant.com",
    "https://logo.clearbit.com/glider.ai",
    "https://logo.clearbit.com/ltimindtree.com",
    "https://logo.clearbit.com/razorpay.com",
    "https://logo.clearbit.com/accenture.com",
    "https://logo.clearbit.com/infosys.com",
    "https://logo.clearbit.com/tcs.com",
    "https://logo.clearbit.com/wipro.com",
    "https://logo.clearbit.com/amazon.com",
    "https://logo.clearbit.com/google.com",
    "https://logo.clearbit.com/microsoft.com",
    "https://logo.clearbit.com/oracle.com",
    "https://logo.clearbit.com/apple.com",
    "https://logo.clearbit.com/techmahindra.com",
    "https://logo.clearbit.com/deloitte.com",
    "https://logo.clearbit.com/capgemini.com",
    "https://logo.clearbit.com/hcltech.com",
    "https://logo.clearbit.com/persistent.com",
    "https://logo.clearbit.com/mindtree.com",
    "https://logo.clearbit.com/byjus.com",
    "https://logo.clearbit.com/zoho.com",
    "https://logo.clearbit.com/freshworks.com",
    "https://logo.clearbit.com/paytm.com",
    "https://logo.clearbit.com/flipkart.com",
    "https://logo.clearbit.com/swiggy.com",
    "https://logo.clearbit.com/zomato.com",
    "https://logo.clearbit.com/meesho.com",
    "https://logo.clearbit.com/naukri.com",
    "https://logo.clearbit.com/sap.com",
    "https://logo.clearbit.com/epam.com",
  ];

  return (
    <section
      id="placements"
      className="bg-gray-900 py-20 text-center overflow-hidden"
    >
      <div data-aos="fade-up">
        <h2 className="text-4xl font-bold text-blue-400 mb-3">
          Our Students Are Placed In Top Companies
        </h2>
        <p className="text-gray-300 text-lg mb-12">
          Join thousands of learners who turned their coding skills into careers.
        </p>
      </div>

      {/* Logo slider animation */}
      <div className="relative flex overflow-x-hidden group">
        {/* First row */}
        <div className="animate-slide flex space-x-10 group-hover:[animation-play-state:paused]">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center bg-white rounded-xl w-52 h-24 p-5 shadow-lg"
            >
              <img
                src={logo}
                alt="Company Logo"
                className="h-10 object-contain transition duration-300"
              />
            </div>
          ))}
        </div>

        {/* Duplicate row for infinite scroll */}
        <div
          className="animate-slide flex space-x-10 group-hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center bg-white rounded-xl w-52 h-24 p-5 shadow-lg"
            >
              <img
                src={logo}
                alt="Company Logo"
                className="h-10 object-contain transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Small screen grid fallback */}
      <div
        className="hidden md:hidden grid-cols-2 gap-4 mt-10 px-6"
        data-aos="fade-up"
      >
        {logos.slice(0, 8).map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center bg-white rounded-lg p-4 shadow-md"
          >
            <img src={logo} alt="Company Logo" className="h-10 object-contain" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PlacementSection;
