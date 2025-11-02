import React from "react";
import kshitij from "../assets/kshtig.jpg";
import harshit from "../assets/harshith.jpg";
import sharath from "../assets/sharath.jpg";
import ravi from "../assets/ravi.jpg";

const Trainers = () => {
  const trainers = [
    {
      name: "Kshitij Kenganavar",
      role: "Senior Technical Instructor",
      experience:
        "6+ years of experience in training and mentoring students in full-stack development and Java technologies.",
      company: "TAP Academy",
      previousRoles: [
        "Senior Technical Instructor at TAP Academy (Jun 2023 - Present)",
        "Senior Technical Trainer at Rooman Technologies (Dec 2021 - Jun 2023)",
        "Senior Technical Trainer at ABC For Technology Training (Nov 2018 - Dec 2021)",
      ],
      quote: "Teacher by passion, not by choice 😊",
      image: kshitij,
    },
    {
      name: "Harshit T",
      role: "Developer & Technical Trainer",
      experience:
        "3+ years of experience as a Developer and Technical Trainer focusing on MERN stack and DSA.",
      company: "TAP Academy",
      previousRoles: [
        "Developer & Technical Trainer at TAP Academy (Sep 2022 - Present)",
      ],
      quote: "Teaching is the greatest act of optimism.",
      image: harshit,
    },
    {
      name: "Sharath R",
      role: "Technical Trainer",
      experience:
        "3+ years of experience in Java, JDBC, J2EE, and database connectivity.",
      company: "TAP Academy",
      previousRoles: [
        "Technical Trainer at TAP Academy (Sep 2022 - Present)",
        "Intern at TAP Academy (Feb 2022 - Sep 2022)",
      ],
      quote: "Dedicated to making Java easy and practical for learners.",
      image: sharath,
    },
    {
      name: "Ravi Magadum",
      role: "Full Stack Developer",
      experience:
        "2+ years of experience in React, Node.js, Spring Boot, and MongoDB. Expert in scalable AI-powered learning platforms.",
      company: "TAP Academy",
      previousRoles: [
        "Full Stack Developer at TAP Academy (Aug 2023 - Present)",
      ],
      quote:
        "Passionate about solving real-world problems through modern technology.",
      image: ravi,
    },
  ];

  return (
    <section className="bg-gradient-to-r from-blue-50 via-white to-blue-100 py-20 px-8 md:px-16 text-gray-800">
      <div className="max-w-7xl mx-auto text-center" data-aos="fade-up">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">
          Meet Our <span className="text-blue-600">Technical Trainers</span>
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Learn from passionate mentors with deep technical expertise and real
          industry experience.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              data-aos="zoom-in"
            >
              <img
                src={trainer.image}
                alt={trainer.name}
                className="w-36 h-36 mx-auto rounded-full object-cover shadow-md mb-4"
              />
              <h3 className="text-2xl font-semibold text-gray-800">
                {trainer.name}
              </h3>
              <p className="text-blue-600 font-medium">{trainer.role}</p>
              <p className="text-gray-500 text-sm mt-1">{trainer.company}</p>
              <p className="text-gray-600 mt-3 text-sm">
                {trainer.experience}
              </p>
              <ul className="text-gray-500 mt-3 text-left text-sm list-disc list-inside">
                {trainer.previousRoles.map((role, i) => (
                  <li key={i}>{role}</li>
                ))}
              </ul>
              <p className="italic text-gray-700 mt-3">“{trainer.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
