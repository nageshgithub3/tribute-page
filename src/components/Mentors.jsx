import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const mentors = [
  {
    name: "Ankith C R",
    role: "Technical Trainer @ Tap Academy",
    experience: "2 yrs 4 mos",
    location: "Bengaluru, Karnataka, India",
    image: "/images/ankith.jpg",
    desc: `Trained 1000+ students in Java across colleges and TAP premises. Mentored and counseled students to secure job offers and contributed to teaching visualizations and technical interviews.`,
    skills: "Java • J2EE • JDBC • SQL • HTML • CSS",
  },
  {
    name: "Poovizhi V P",
    role: "Technical Trainer @ Tap Academy",
    experience: "1 yr 11 mos",
    location: "Bengaluru, Karnataka, India",
    image: "/images/poovizhi.jpg",
    desc: `Mentors students in Core Java, SQL, HTML, CSS, JavaScript, and React. Conducts workshops, mock interviews, and project sessions to enhance employability.`,
    skills: "Java • SQL • React • JavaScript • HTML • CSS",
  },
  {
    name: "Bibek Singh",
    role: "Java Backend Developer | Full Stack Engineer",
    experience: "3 yrs 4 mos",
    location: "Bengaluru, Karnataka, India",
    image: "/images/bibek.jpg",
    desc: `Experienced Java developer and DSA expert with strong backend and full-stack development skills. Former Software Developer at Zepto.`,
    skills: "Java • Spring Boot • SQL • DSA • Web Development",
  },
  {
    name: "Deeraj C",
    role: "Technical Trainer @ Tap Academy",
    experience: "2 yrs",
    location: "Bengaluru, Karnataka, India",
    image: "/images/deeraj.jpg",
    desc: `Passionate technical trainer specializing in Java and full-stack technologies. Focused on improving students' coding and problem-solving confidence.`,
    skills: "Java • HTML • CSS • Problem Solving",
  },
  
  {
    name: "Sakshi K S",
    role: "Technical Trainer @ Tap Academy",
    experience: "3 yrs 9 mos",
    location: "Bengaluru, Karnataka, India",
    image: "/images/sakshi.jpg",
    desc: `Dedicated trainer delivering engaging technical sessions. Helps students build strong fundamentals and prepares them for placement success.`,
    skills: "Core Java • Web Development • Communication Skills",
  },
  {
  name: "Santhosh H G",
  role: "Technical Trainer @ Tap Academy",
  experience: "2 yrs 6 mos",
  location: "Bengaluru South, Karnataka, India",
  image: "/images/santhosh.jpg",
  desc: `Java Developer, Full-Stack Web Developer, and Game Developer (Unity Certified). Passionate about teaching, technology, and mentoring students to build analytical and debugging skills.`,
  skills: "Java • Full Stack Development • Unity (Game Dev) • AR-VR • Debugging • Analytical Skills",
},
];

const Mentors = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section className="bg-gray-900 text-white py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2
          className="text-4xl font-bold mb-8 text-teal-400"
          data-aos="fade-down"
        >
          Meet Our Mentors
        </h2>
        <p className="text-gray-300 mb-16" data-aos="fade-up">
          Learn from dedicated trainers and engineers who shape students into
          industry-ready professionals.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {mentors.map((mentor, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-teal-500/30 transition-transform duration-300 hover:scale-105"
              data-aos="zoom-in"
            >
              <img
                src={mentor.image}
                alt={mentor.name}
                className="w-28 h-28 object-cover rounded-full mx-auto border-4 border-teal-400 mb-4"
              />
              <h3 className="text-xl font-semibold text-teal-300">
                {mentor.name}
              </h3>
              <p className="text-gray-400">{mentor.role}</p>
              <p className="text-gray-500 text-sm mt-1">
                {mentor.experience} • {mentor.location}
              </p>
              <p className="text-gray-300 mt-4 text-sm italic">
                "{mentor.desc}"
              </p>
              <div className="mt-4">
                <p className="text-xs text-gray-400">Skills:</p>
                <p className="text-teal-300 text-sm">{mentor.skills}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mentors;
