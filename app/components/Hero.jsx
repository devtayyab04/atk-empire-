"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
const typingText =
  "EXPERIENCE DESIGN - WEB & MOBILE APPS - DIGITAL MARKETING".split("");

const textVariant = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.8, ease: "easeOut" },
  }),
};

const Hero = () => {
  return (
    <section className="bg-white relative overflow-hidden">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left px-10 py-10">
          <span className="typewriter-text text-black font-bold text-xs sm:text-sm mb-3 tracking-wide">
            EXPERIENCE DESIGN - WEB & MOBILE APPS - DIGITAL MARKETING
          </span>
          <div className="leading-tight drop-shadow-[4px_4px_6px_rgba(0,0,0,0.35)]">
            {["SOFTWARE", "DEVELOPMENT", "AGENCY"].map((word, i) => (
              <motion.h1
                key={i}
                custom={i}
                variants={textVariant}
                initial="hidden"
                animate="show"
                className="text-[#003140] font-extrabold text-4xl sm:text-6xl lg:text-7xl"
              >
                {word}
                <br className="hidden lg:block" />
              </motion.h1>
            ))}
          </div>

          <motion.p
            variants={textVariant}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 text-gray-700 text-base sm:text-lg max-w-lg leading-relaxed"
          >
            Tech Empire Inc. is a top-notch software development company
            offering world-className website development, mobile apps, logo
            design & digital marketing services.
          </motion.p>

          <div className="mt-8">
            <Link href="/">
              <button className="group relative inline-flex h-[calc(48px+8px)] items-center justify-center rounded-full bg-[#003140] py-1 pl-6 pr-14 font-medium text-neutral-50 hover:text-[#003140] cursor-pointer">
                <span className="z-10 pr-2">Get Started Now</span>
                <div className="absolute right-1 inline-flex h-12 w-12 items-center justify-end rounded-full bg-white  transition-[width] group-hover:w-[calc(100%-8px)]">
                  <div className="mr-3.5 flex items-center justify-center">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 15 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-black"
                    >
                      <path
                        d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                        fill="currentColor"
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </div>
                </div>
              </button>
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center md:relative">
          <img
            src="https://techempire.co/wp-content/uploads/2020/12/Techempre-banner.gif"
            alt="Tech Empire Hero"
            className="w-full h-auto max-w-[600px] md:max-w-[500px] lg:max-w-[650px] xl:max-w-[700px] object-contain md:translate-y-10 lg:translate-y-16"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
