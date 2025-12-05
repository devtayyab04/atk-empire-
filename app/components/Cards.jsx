import React from "react";
import {
  FaBullhorn,
  FaPencilRuler,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";
import Link from "next/link";

const Cards = () => {
  return (
    <div>
      <section className="text-gray-600 body-font bg-[#003140]">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20 ">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight ">
              Tech Empire Inc, The All-In-One Ultimate Solution To Your Digital
              Query!
            </h1>
            <p className="text-gray-400 text-base sm:text-lg mt-6 leading-relaxed max-w-3xl">
              Tech Empire Inc. provides the best solutions to your digital
              requirements offering the most premium software development
              services.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-10 cursor-pointer">
            <div className="w-full sm:w-[90%] md:w-[30%] bg-[#004B63] border border-[#04C4F4] rounded-2xl p-10 text-white transition-all duration-300 hover:bg-[#04C4F4] hover:text-[#003140] hover:-translate-y-2">
              <Link href="/services/digital">
                <div className="flex flex-col space-y-6">
                  {/* <div className="text-white text-6xl">🚀</div> */}
                  <FaBullhorn className="text-white text-5xl" />

                  <h2 className="text-2xl font-semibold">Digital Marketing.</h2>
                  <p className="text-gray-300 leading-relaxed">
                    We provide effective digital marketing strategies that
                    attract new customers, increase revenue, and help you
                    achieve your goals.
                  </p>
                </div>
              </Link>
            </div>
            <div className="w-full sm:w-[90%] md:w-[30%] bg-[#004B63] border border-[#04C4F4] rounded-2xl p-10 text-white transition-all duration-300 hover:bg-[#04C4F4] hover:text-[#003140] hover:-translate-y-2">
              <Link href="/services/experience">
                <div className="flex flex-col space-y-6">
                  {/* <div className="text-white text-6xl">⚡</div> */}
                  <FaPencilRuler className="text-white text-5xl" />
                  <h2 className="text-2xl font-semibold">Experience Design</h2>
                  <p className="text-gray-300 leading-relaxed">
                    Here at Tech Tech Empire Inc., we deliver captivating
                    designs that enhance user engagement and satisfaction.
                  </p>
                </div>
              </Link>
            </div>
            <div className="w-full sm:w-[90%] md:w-[30%] bg-[#004B63] border border-[#04C4F4] rounded-2xl p-10 text-white transition-all duration-300 hover:bg-[#04C4F4] hover:text-[#003140] hover:-translate-y-2">
              <Link href="/services/web">
                <div className="flex flex-col space-y-6">
                  {/* <div className="text-white text-6xl">💻</div> */}
                  <FaLaptopCode className="text-white text-5xl" />
                  <h2 className="text-2xl font-semibold">Web & Mobile Apps</h2>
                  <p className="text-gray-300 leading-relaxed">
                    At Tech Empire Inc., we offer top-notch web designs and
                    responsive mobile applications that cater to your unique
                    business requirnments.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cards;
