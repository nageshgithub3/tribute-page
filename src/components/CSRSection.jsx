import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const CSRSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="bg-blue-400 rounded-3xl text-white py-16 px-8 md:px-20 mt-10 shadow-lg overflow-hidden"
      id="csr"
      data-aos="fade-up"
    >
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div data-aos="fade-right">
          <h2 className="text-4xl font-bold mb-6">Join Our CSR Mission</h2>
          <p className="text-lg mb-6 leading-relaxed">
            We believe in creating equal opportunities for all.
            Through our CSR program, we select talented students from our partner
            colleges and provide them with:
          </p>

          <ul className="list-disc list-inside space-y-2 mb-8 text-white/90">
            <li>Completely free training programs</li>
            <li>Unlimited interview opportunities</li>
            <li>Direct access to 3000+ hiring partners</li>
            <li>End-to-end career support</li>
          </ul>

          <button
            className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-blue-100 transition duration-300"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            Partner with us
          </button>
        </div>

        {/* Right Side Stats */}
        <div className="grid grid-cols-2 gap-6" data-aos="fade-left">
          {[
            { number: "10,000+", label: "Students Trained Free" },
            { number: "500+", label: "College Partners" },
            { number: "3000+", label: "Hiring Partners" },
            { number: "95%", label: "Placement Success" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-blue-300/40 backdrop-blur-md rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition duration-300"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <h3 className="text-3xl font-bold">{stat.number}</h3>
              <p className="text-white/90 mt-2 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CSRSection;
