import React from "react";
import javaCourse from "../assets/java_course.jpeg";
import dataCourse from "../assets/data_course.jpg";

const Course = () => {
  return (
    <section
      className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-16 px-8 md:px-20 text-white"
      id="courses"
    >
      <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
        <h2 className="text-4xl font-bold mb-8 text-white">
          Our <span className="text-blue-400">Courses</span>
        </h2>
        <p className="text-lg text-gray-300 mb-12">
          Tap Academy offers industry-ready programs designed to help you master
          in-demand skills. Choose your learning path and start your tech career
          today!
        </p>

        {/* Courses Section */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Java Full Stack */}
          <div
            className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
            data-aos="fade-right"
          >
            <img
              src={javaCourse}
              alt="Java Full Stack"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-3 text-blue-400">
                Java Full Stack Web Development with AI
              </h3>
              <p className="text-gray-300 mb-4">
                Learn to build full-fledged web apps using Java, Spring Boot,
                and modern frontend tools. Get placement training and work on
                real-world projects.
              </p>
              <button
                onClick={() =>
                  window.open(
                    "https://thetapacademy.com/java-fullstack-details",
                    "_blank"
                  )
                }
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition duration-300"
              >
                Know More
              </button>
            </div>
          </div>

          {/* Data Science */}
          <div
            className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
            data-aos="fade-left"
          >
            <img
              src={dataCourse}
              alt="Data Science with Gen-AI"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-3 text-green-400">
                Data Science with Gen-AI
              </h3>
              <p className="text-gray-300 mb-4">
                Master Python, Machine Learning, and AI-driven analytics with
                hands-on projects designed to make you job-ready in the data
                science domain.
              </p>
              <button
                onClick={() =>
                  window.open(
                    "https://thetapacademy.com/data-science-course",
                    "_blank"
                  )
                }
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition duration-300"
              >
                Know More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Course;
