import React from "react";
import { FaBriefcase } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const page = () => {
  return (
    <div>
      <Navbar />
      <section
        className="relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://media.istockphoto.com/id/1413190521/vector/customer-service-call-center-hotline-operators-with-headphones-on-laptop-screen.jpg?s=612x612&w=0&k=20&c=3f4VzU7IbJoZt4adKXuPnhRroUl-3QsLmGN6LjblJqk=')",
        }}
      >
        <div className="absolute inset-0 bg-[#003140]/80"></div>
        <div className="relative container mx-auto flex flex-col items-center justify-center h-[80vh] text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Contact Us
          </h1>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container px-20 py-24 mx-auto">
          <div className="flex flex-wrap -m-4 text-center">
            <div className="p-4 md:w-1/3 w-full">
              <div className="border-2 border-gray-200 rounded-lg p-8 h-full flex flex-col items-center justify-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 mb-4 text-blue-500">
                  <img
                    src="https://techempire.co/wp-content/uploads/2023/03/icon-8.png"
                    alt="Phone Icon"
                    className="w-16 h-16 mx-auto"
                  />
                </div>
                <h2 className="text-xl font-bold text-[#003140] mb-2">
                  Phone Number
                </h2>
                <div className="w-8 h-[2px] bg-gray-800 mb-3"></div>
                <p className="text-black text-lg font-medium">(858) 321-3321</p>
              </div>
            </div>
            <div className="p-4 md:w-1/3 w-full">
              <div className="border-2 border-gray-200 rounded-lg p-8 h-full flex flex-col items-center justify-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 mb-4 text-[#003140]">
                  <img
                    src="https://techempire.co/wp-content/uploads/2023/03/icon-9.png"
                    alt="Home Icon"
                    className="w-16 h-16 mx-auto"
                  />
                </div>
                <h2 className="text-xl font-bold text-[#003140] mb-2">
                  Office Address
                </h2>
                <div className="w-8 h-[2px] bg-gray-800 mb-3"></div>
                <p className="text-black leading-relaxed text-center">
                  9747 Businesspark Ave, Suite 232, San Diego, 92131, CA
                </p>
              </div>
            </div>
            <div className="p-4 md:w-1/3 w-full">
              <div className="border-2 border-gray-200 rounded-lg p-8 h-full flex flex-col items-center justify-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 mb-4 text-blue-500">
                  <img
                    src="https://techempire.co/wp-content/uploads/2023/03/icon-10.png"
                    alt="Mail Icon"
                    className="w-16 h-16 mx-auto"
                  />
                </div>
                <h2 className="text-xl font-bold text-[#003140] mb-2">
                  Email Address
                </h2>
                <div className="w-8 h-[2px] bg-gray-800 mb-3"></div>
                <p className="text-black text-lg font-medium">
                  hello@techempire.co
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font relative">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-12">
            <span className="text-indigo-500 uppercase tracking-widest text-sm font-medium">
              Get Pure Estimate
            </span>
            <h1 className="sm:text-3xl text-2xl font-semibold title-font mb-4 text-gray-900">
              Get In Touch With Us
            </h1>
          </div>
          <form className="lg:w-2/3 md:w-3/4 mx-auto bg-white shadow-lg rounded-2xl p-10">
            <div className="flex flex-wrap -m-2">
              <div className="p-2 w-1/2">
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter full name"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition duration-200 ease-in-out"
                  />
                  <p className="text-red-500 text-sm mt-1 hidden peer-invalid:block">
                    The field is required.
                  </p>
                </div>
              </div>
              <div className="p-2 w-1/2">
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter email address"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition duration-200 ease-in-out"
                  />
                  <p className="text-red-500 text-sm mt-1 hidden peer-invalid:block">
                    The field is required.
                  </p>
                </div>
              </div>
              <div className="p-2 w-1/2">
                <div className="relative">
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    placeholder="Phone number"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition duration-200 ease-in-out"
                  />
                </div>
              </div>
              <div className="p-2 w-1/2">
                <div className="relative">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Select Subject"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition duration-200 ease-in-out"
                  />
                </div>
              </div>
              <div className="p-2 w-full">
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Write message"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 h-40 resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition duration-200 ease-in-out"
                  ></textarea>
                </div>
              </div>
              <div className="p-2 w-full">
                <label className="inline-flex items-start text-gray-700 text-sm">
                  <input
                    type="checkbox"
                    className="mt-1 mr-2 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                  />
                  I agree to be contacted by{" "}
                  <span className="font-semibold ml-1">techempire Inc.</span>{" "}
                  via email and/or message.
                </label>
              </div>
              <div className="p-2 w-full">
                <button
                  type="submit"
                  className="flex mx-auto text-white bg-[#003140] hover:bg-[#023e50] border-0 py-3 px-10 rounded-full text-lg font-semibold shadow-md transition duration-200 cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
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
          <button className="flex items-center gap-2 bg-[#003140] hover:bg-[#02455a] text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition duration-300 cursor-pointer">
            <FaBriefcase className="w-5 h-5" />
            HIRE US
          </button>
          <button className="flex items-center gap-2 border border-[#003140] text-black hover:bg-green-50 font-semibold px-8 py-3 rounded-lg transition duration-300 cursor-pointer">
            <IoMdMail className="w-5 h-5" />
            CONTACT US
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default page;
