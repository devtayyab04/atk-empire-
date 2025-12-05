"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
const AboutPage = () => {
  const logos = [
    "https://techempire.co/wp-content/uploads/2020/12/6.png",
    "https://techempire.co/wp-content/uploads/2020/12/7.png",
    "https://techempire.co/wp-content/uploads/2020/12/9.png",
    "https://techempire.co/wp-content/uploads/2020/12/8.png",
    "https://techempire.co/wp-content/uploads/2020/12/5.png",
    "https://techempire.co/wp-content/uploads/2020/12/4.png",
    "https://techempire.co/wp-content/uploads/2020/12/2-2.png",
    "https://techempire.co/wp-content/uploads/2020/12/10.png",
    "https://techempire.co/wp-content/uploads/2020/12/1-2.png",
    "https://techempire.co/wp-content/uploads/2020/12/3.png",
  ];

  const useCountUp = (end, duration = 2000) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      let start = 0;
      const increment = end / (duration / 16);
      const counter = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(counter);
        }
        setCount(Math.floor(start));
      }, 16);
      return () => clearInterval(counter);
    }, [end, duration]);
    return count;
  };

  const customers = useCountUp(6816);
  const code = useCountUp(10000);
  const projects = useCountUp(200);
  const landmark = useCountUp(194);

  return (
    <div>
      <Navbar />
      <section
        className="relative bg-cover bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://png.pngtree.com/png-vector/20220615/ourmid/pngtree-two-businessmen-reach-a-deal-or-agreement-shaking-hands-on-cooperation-png-image_5084782.png')",
        }}
      >
        <div className="absolute inset-0 bg-[#003140]/80"></div>
        <div className="relative container mx-auto flex flex-col items-center justify-center h-[80vh] text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">About Us</h1>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-10 py-24 md:flex-row flex-col items-center">
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
            <img
              className="object-cover object-center rounded shadow-lg"
              alt="team"
              src="https://techempire.co/wp-content/uploads/2023/04/sofware-develpment.jpg"
            />
          </div>
          <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
            <span className="text-black font-bold">About Us</span>
            <h2 className="title-font sm:text-4xl text-3xl mb-4 font-bold text-[#003140]">
              A Creative Powerhouse For Your Digital Needs
            </h2>
            <p className="mb-8 leading-relaxed w-4/5 text-gray-700">
              Tech Empire Inc. is a web design and software company offering
              digital solutions for businesses. We specialize in website and
              mobile app development, logo design, and digital marketing. Our
              goal is to help you build a unique brand and generate high revenue
              through well-designed websites. Our vigilant team works to
              understand your vision and create appealing designs. We are
              committed to providing top-quality customized digital solutions
              that meet your specific business objectives.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#f8f8f8] py-20 px-10">
        <div className="container mx-auto text-center">
          <p className="text-black font-semibold text-lg">Fun Fact</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#003140] mb-16">
            Our Company Growth
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-3xl shadow-md py-10 px-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
              <img
                src="https://techempire.co/wp-content/uploads/2021/07/icon-2.png"
                alt="Customers"
                className="w-20 mx-auto mb-6"
              />
              <div className="w-16 h-[3px] bg-[#00A6E3] mx-auto mb-6 rounded"></div>
              <h3 className="text-5xl font-extrabold text-[#0B1134]">
                {customers.toLocaleString()}+
              </h3>
              <p className="mt-3 text-gray-400 text-lg">Satisfied Customers</p>
            </div>
            <div className="bg-white rounded-3xl shadow-md py-10 px-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
              <img
                src="https://techempire.co/wp-content/uploads/2021/07/icon-3.png"
                alt="Code"
                className="w-20 mx-auto mb-6"
              />
              <div className="w-16 h-[3px] bg-[#00A6E3] mx-auto mb-6 rounded"></div>
              <h3 className="text-5xl font-extrabold text-[#0B1134]">
                {Math.floor(code / 1000)}K
              </h3>
              <p className="mt-3 text-gray-400 text-lg">Writable Code</p>
            </div>
            <div className="bg-white rounded-3xl shadow-md py-10 px-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
              <img
                src="https://techempire.co/wp-content/uploads/2021/07/icon-4.png"
                alt="Projects"
                className="w-20 mx-auto mb-6"
              />
              <div className="w-16 h-[3px] bg-[#00A6E3] mx-auto mb-6 rounded"></div>
              <h3 className="text-5xl font-extrabold text-[#0B1134]">
                {projects}+
              </h3>
              <p className="mt-3 text-gray-400 text-lg">Projects Done</p>
            </div>
            <div className="bg-white rounded-3xl shadow-md py-10 px-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
              <img
                src="https://techempire.co/wp-content/uploads/2021/07/icon-5.png"
                alt="Landmark"
                className="w-20 mx-auto mb-6"
              />
              <div className="w-16 h-[3px] bg-[#00A6E3] mx-auto mb-6 rounded"></div>
              <h3 className="text-5xl font-extrabold text-[#0B1134]">
                {landmark}+
              </h3>
              <p className="mt-3 text-gray-400 text-lg">Worldwide Landmark</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-200 py-12 px-15 overflow-hidden">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between ">
          <div className="md:w-1/3 text-center md:text-left mb-8 md:mb-0">
            <h1 className="text-3xl md:text-3xl font-extrabold text-[#003140] leading-snug uppercase pt-9">
              Get the best services at a feasible cost!
            </h1>
            <Link href="/client">
              <button className="mt-5 bg-[#003140] hover:bg-[#034154] text-white font-semibold py-3 px-6 rounded-lg inline-flex items-center cursor-pointer">
                View All
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </Link>
          </div>
          <div className="md:w-2/3 overflow-hidden relative">
            <div className="flex items-center space-x-12 scroll-track">
              {logos.concat(logos).map((logo, index) => (
                <img
                  key={index}
                  src={logo}
                  alt={`Logo ${index + 1}`}
                  className="max-h-12 object-contain grayscale hover:grayscale-0 transition"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutPage;
