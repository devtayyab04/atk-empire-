"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  FaBullseye,
  FaPalette,
  FaCubes,
  FaMobileAlt,
  FaHeadset,
} from "react-icons/fa";

const Inc = () => {
  const testimonials = [
    {
      name: "Nicola John",
      text: "Tech Empire Inc. has been amazing. The factors that set them apart from the competition were their agile procedure and superb adaptability. They recognized our needs, assisted us in developing our digital strategy and plan, launched sponsored advertisements, and produced leads for us simultaneously.",
    },
    {
      name: "Samantha Paul",
      text: "We adore the manner they handled the project’s execution and delivery. They are helpful, and on top of that, they are available around the clock to offer assistance and project-related insights. While numerous things are happening simultaneously, they put everything together. We appreciated how creative they were with our project while still maintaining our strict deadline.",
    },
    {
      name: "Shane Morris",
      text: "The experience of working with Tech Empire Inc. has been fantastic. We had heard great things about the team before beginning our project with them, and they lived up to our hopes and expectations by providing exactly what we had requested. The website’s construction and design were faultless, and it merged user experience, mobile friendliness, and an excellent response rate.",
    },
  ];
  const items = [
    {
      title: "Innovation",
      text: "In everything we do, our California-based web design company innovates. With our top-notch services, we hope to help your company expand.",
      icon: <FaBullseye className="text-[#003140] w-10 h-10" />,
    },
    {
      title: "Creativity",
      text: "Custom software development company California offers long-term, innovative, inspiring, credible and creative solutions for all your digital needs.",
      icon: <FaPalette className="text-[#003140] w-10 h-10" />,
    },
    {
      title: "Customized Design",
      text: "Our web design services guarantee that you will astound your audience with beautiful, custom designs that reflect the identity and worth of your company.",
      icon: <FaCubes className="text-[#003140] w-10 h-10" />,
    },
    {
      title: "Quick-to-Respond Website Design",
      text: "Our California web design company offers responsive website design, automatically adjusting for different screen sizes and viewports.",
      icon: <FaMobileAlt className="text-[#003140] w-10 h-10" />,
    },
    {
      title: "24/7 Active Support",
      text: "To ensure that clients receive assistance when needed, our California web design firm provides 24/7 online help.",
      icon: <FaHeadset className="text-[#003140] w-10 h-10" />,
    },
  ];
  return (
    <section className="  bg-gray-200">
      <div className="container mx-auto flex flex-col lg:flex-row items-start gap-16">
        <div className="relative w-full lg:w-1/2 h-[900px]  overflow-hidden bg-[#003140]">
          <div className="absolute inset-0 bg-opacity-60 bg-[#003140] "></div>
          <div className="relative z-10 flex flex-col justify-start h-full px-10 py-15 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              What Our Customers Are Saying
            </h2>
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={true}
              spaceBetween={30}
              className="w-full"
            >
              {testimonials.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="text-center px-4 py-10 md:px-8">
                    <p className="text-lg md:text-xl italic leading-relaxed mb-6">
                      “{item.text}”
                    </p>
                    <h4 className="text-xl font-semibold text-sky-400">
                      {item.name}
                    </h4>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <img
              src="https://techempire.co/wp-content/uploads/2023/04/Untitled-1-1.png"
              alt=""
              className="w-50 h-50 absolute bottom-0 right-50 mb-4 mr-4 opacity-70  md:block hidden"
            />
          </div>
        </div>
        <div className="w-full lg:w-1/2 py-15 px-5 lg:px-10 ">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Why Choose Tech Empire Inc.?
          </h2>
          <div className="space-y-10 mt-10">
            {items.map((item, idx) => (
              <div key={idx} className="flex items-start gap-6">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mt-1 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Inc;
