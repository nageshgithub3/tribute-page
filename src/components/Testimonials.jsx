import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Sai Kiran Dasari",
    role: "Full Stack Developer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: `"TAP Academy provides excellent training with a focus on practical learning. Their use of 3D visuals makes complex concepts easy to understand. Trainers are knowledgeable, friendly, and always ready to help. The curriculum is well-structured and job-oriented. Mock interviews and resume-building sessions are very helpful."`,
  },
  {
    name: "Priya Sharma",
    role: "Software Engineer at Infosys",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: `"Tap Academy helped me land my dream job! The mentors guided me through every step — from DSA to interview prep. Highly recommended!"`,
  },
  {
    name: "Rahul Mehta",
    role: "Backend Developer at Wipro",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    text: `"The 3D visual approach is amazing! I finally understood complex coding topics easily. Tap Academy really cares about your success."`,
  },
  {
    name: "Sneha Verma",
    role: "UI/UX Designer at Capgemini",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    text: `"Tap Academy gave me the confidence to start designing professionally. The real-world projects and support from mentors were outstanding!"`,
  },
  {
    name: "Amit Patel",
    role: "Data Analyst at Deloitte",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    text: `"The mentors made every concept crystal clear. Their mock interviews and resume guidance sessions helped me secure my first job."`,
  },
  {
    name: "Neha Gupta",
    role: "Frontend Developer at TCS",
    image: "https://randomuser.me/api/portraits/women/23.jpg",
    text: `"I was a beginner in coding, but Tap Academy made it fun and easy to learn. The trainers are patient and explain everything clearly."`,
  },
  {
    name: "Karan Singh",
    role: "Software Developer at Cognizant",
    image: "https://randomuser.me/api/portraits/men/36.jpg",
    text: `"From coding to communication skills, Tap Academy shaped me into a confident professional. Grateful for their constant support!"`,
  },
  {
    name: "Ananya Das",
    role: "Java Developer at Accenture",
    image: "https://randomuser.me/api/portraits/women/40.jpg",
    text: `"Tap Academy helped me transition from a fresher to a working developer. The projects and assignments were very practical."`,
  },
  {
    name: "Rohit Sinha",
    role: "Full Stack Engineer at LTI Mindtree",
    image: "https://randomuser.me/api/portraits/men/50.jpg",
    text: `"The learning experience was top-notch. The trainers genuinely care about your growth and help you master real-world tech skills."`,
  },
  {
    name: "Divya Nair",
    role: "Software Engineer at Zoho",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    text: `"Tap Academy not only taught me coding but also teamwork and problem-solving. I highly recommend it for anyone starting their career!"`,
  },
];

const Testimonials = () => {
  return (
    <section className="bg-gray-900 text-white py-20 px-6 md:px-20">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          What Our <span className="text-blue-400">Students Say</span>
        </h2>
        <p className="text-gray-400 text-lg">
          Real stories from our successful learners who transformed their careers.
        </p>
      </div>

      {/* Swiper Slider */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop
        className="max-w-4xl mx-auto"
      >
        {testimonials.map((t, index) => (
          <SwiperSlide key={index}>
            <div className="bg-gray-800 rounded-2xl shadow-lg p-8 md:p-12 relative border border-gray-700">
              <FaQuoteLeft className="text-blue-400 text-5xl absolute top-6 left-6 opacity-20" />
              <div className="flex flex-col md:flex-row items-center gap-6">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-blue-400"
                />
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-semibold">{t.name}</h3>
                  <p className="text-gray-400">{t.role}</p>
                  <div className="flex justify-center md:justify-start mt-2 text-yellow-400">
                    {Array(5)
                      .fill()
                      .map((_, i) => (
                        <FaStar key={i} />
                      ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-300 mt-6 italic leading-relaxed">{t.text}</p>
              <p className="text-sm text-gray-500 text-right mt-4">Verified Student</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
