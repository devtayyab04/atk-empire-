import React from "react";
import Link from "next/link";
const Icons = () => {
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

  return (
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
  );
};

export default Icons;
