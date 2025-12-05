// import { Link } from "lucide";
import React from "react";
import { FaBriefcase } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import Link from "next/link";

const Project = () => {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-24 px-5 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="absolute w-3 h-3 bg-yellow-400 rounded-full top-20 left-10 animate-bounce" />
      <div className="absolute w-3 h-3 bg-green-400 rounded-full top-40 right-16 animate-pulse" />
      <div className="absolute w-3 h-3 bg-pink-500 rounded-full bottom-16 left-20 animate-bounce" />
      <div className="absolute w-3 h-3 bg-green-600 rounded-full bottom-10 right-20 animate-pulse" />
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-[#003140] mb-3 relative inline-block">
          Tell Us About Your Project
          <span className="block w-16 h-[2px] bg-black mx-auto mt-2"></span>
        </h2>
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-[#003140] tracking-tight leading-tight mb-10">
        OUR VIGILANT TEAM OF EXPERTS IS <br /> READY TO AID YOU.
      </h1>
      <div className="flex flex-wrap justify-center gap-6">
        <Link href="/contact">
          <button className="flex items-center gap-2 bg-[#003140] hover:bg-[#02455a] text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition duration-300 cursor-pointer">
            <FaBriefcase className="w-5 h-5" />
            HIRE US
          </button>
        </Link>
        <Link href="/contact">
          <button className="flex items-center gap-2 border border-[#003140] text-black hover:bg-green-50 font-semibold px-8 py-3 rounded-lg transition duration-300 cursor-pointer">
            <IoMdMail className="w-5 h-5" />
            CONTACT US
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Project;
