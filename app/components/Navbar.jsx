"use client";
import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  return (
    <>
      <header className="text-gray-600 body-font bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex flex-wrap p-5 flex-row items-center justify-between">
          <Link
            className="flex title-font font-medium items-center text-gray-900"
            href="/"
          >
            <h1 className="ml-3 text-3xl text-black font-bold font-mono">
              ATK|<span className="text-[#003140] font-mono">EMPIRE</span>
            </h1>
          </Link>
          <button
            className="inline-flex md:hidden items-center justify-center text-black hover:text-[#003140] focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
          <nav
            className={`${
              menuOpen ? "flex" : "hidden"
            } md:flex flex-col md:flex-row md:items-center text-base justify-center text-black font-semibold absolute md:static bg-white w-full left-0 top-[80px] md:w-auto shadow-md md:shadow-none transition-all duration-300`}
          >
            <Link
              href="/"
              className="px-5 py-2 md:py-0 hover:text-[#003140] hover:underline cursor-pointer"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="px-5 py-2 md:py-0 hover:text-[#003140] hover:underline cursor-pointer"
            >
              About Us
            </Link>
            <div className="flex justify-center items-center font-sans text-[16px] text-black">
              <div
                className="relative group w-full md:w-auto"
                onClick={() => setDropdownVisible(!dropdownVisible)}
                onMouseEnter={() => setDropdownVisible(true)}
                onMouseLeave={() => setDropdownVisible(false)}
              >
                <Link
                  href="#"
                  className={`relative flex items-center justify-between md:justify-center gap-3 
      px-5 py-2 md:px-9 md:py-3 w-full md:w-auto
      overflow-hidden transition-all duration-[480ms] rounded-t-lg ease-[cubic-bezier(0.23,1,0.32,1)] 
      ${dropdownVisible ? "text-white bg-[#003140]" : "text-black"}`}
                >
                  <span>Services</span>
                  <svg
                    viewBox="0 0 360 360"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`w-[14px] h-[14px] transition-all duration-[480ms] ease-[cubic-bezier(0.23,1,0.32,1)] 
        ${dropdownVisible ? "fill-white rotate-180" : "fill-black"}`}
                  >
                    <path
                      d="M325.607,79.393c-5.857-5.857-15.355-5.858-21.213,0.001l-139.39,139.393L25.607,79.393 
        c-5.857-5.857-15.355-5.858-21.213,0.001c-5.858,5.858-5.858,15.355,0,21.213l150.004,150c2.813,2.813,6.628,4.393,10.606,4.393 
        s7.794-1.581,10.606-4.394l149.996-150C331.465,94.749,331.465,85.251,325.607,79.393z"
                    />
                  </svg>
                </Link>
                <div
                  className={`absolute left-0 md:top-full flex flex-col items-center 
      w-full rounded-b-2xl overflow-hidden border border-[#003140] bg-white z-10 
      transition-all duration-[480ms] ease-[cubic-bezier(0.23,1,0.32,1)]
      ${
        dropdownVisible
          ? "opacity-100 visible translate-y-0 pointer-events-auto"
          : "opacity-0 invisible -translate-y-3 pointer-events-none"
      }
      md:group-hover:opacity-100 md:group-hover:visible md:group-hover:translate-y-0 md:group-hover:pointer-events-auto`}
                >
                  <Link
                    href="/services/digital"
                    className="relative w-full text-center py-3 px-6 transition-all hover:text-white hover:bg-[#003140]"
                  >
                    Digital Marketing
                  </Link>
                  <Link
                    href="/services/experience"
                    className="relative w-full text-center py-3 px-6 transition-all hover:text-white hover:bg-[#003140]"
                  >
                    Experience Design
                  </Link>
                  <Link
                    href="/services/web"
                    className="relative w-full text-center py-3 px-6 transition-all hover:text-white hover:bg-[#003140]"
                  >
                    Web & Mobile Apps
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/work"
              className="px-5 py-2 md:py-0 hover:text-[#003140] hover:underline cursor-pointer"
            >
              Our Work
            </Link>
            <Link
              href="/blogs"
              className="px-5 py-2 md:py-0 hover:text-[#003140] hover:underline cursor-pointer"
            >
              Blogs
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2 md:py-0 hover:text-[#003140] hover:underline cursor-pointer"
            >
              Contact
            </Link>
          </nav>
          <div className="hidden md:flex p-5 overflow-hidden w-[60px] h-[60px] hover:w-[200px] bg-[#003140] shadow-[2px_2px_20px_rgba(0,0,0,0.08)] rounded-full group items-center hover:duration-300 duration-300 cursor-pointer">
            <div className="flex items-center justify-center fill-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                id="Isolation_Mode"
                data-name="Isolation Mode"
                viewBox="0 0 24 24"
                width="22"
                height="22"
              >
                <path d="M18.9,16.776A10.539,10.539,0,1,0,16.776,18.9l5.1,5.1L24,21.88ZM10.5,18A7.5,7.5,0,1,1,18,10.5,7.507,7.507,0,0,1,10.5,18Z"></path>
              </svg>
            </div>
            <input
              type="text"
              placeholder="search"
              className="outline-none text-[20px] bg-transparent w-full text-white font-normal px-4"
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
