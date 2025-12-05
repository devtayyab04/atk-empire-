"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
const CATEGORIES = [
  "All",
  "Website Design & Development",
  "Custom Logo",
  "Digital Marketing",
  "App Development",
  "Profile & Brochure Design",
];

const projects = [
  {
    id: 1,
    title: "Rocking Recipes",
    subtitle: "Restaurant Website",
    desktopImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80",
    mobileImage:
      "https://images.unsplash.com/photo-1541542684-1b2e8d6b0c2d?w=600&q=80",
    categories: ["Website Design & Development", "Digital Marketing"],
    description: "Full-stack restaurant website with online ordering & CMS.",
  },
  {
    id: 2,
    title: "Engineering Consultant",
    subtitle: "Corporate Website",
    desktopImage:
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=1200&q=80",
    mobileImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80",
    categories: ["Website Design & Development", "Profile & Brochure Design"],
    description: "Engineering firm site with service pages and lead capture.",
  },
  {
    id: 3,
    title: "Lawyers & Co.",
    subtitle: "Legal Firm",
    desktopImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&q=80",
    mobileImage:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    categories: ["Website Design & Development", "Custom Logo"],
    description: "Professional legal website with case studies & contact flow.",
  },
  {
    id: 4,
    title: "Appify",
    subtitle: "Mobile App Landing",
    desktopImage:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80",
    mobileImage:
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=600&q=80",
    categories: ["App Development", "Digital Marketing"],
    description: "App landing page with CTA, features, and download links.",
  },
  {
    id: 5,
    title: "BrandForge",
    subtitle: "Branding & Logo",
    desktopImage:
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200&q=80",
    mobileImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    categories: ["Custom Logo", "Profile & Brochure Design"],
    description: "Brand identity, logo and brochure suite for new brand.",
  },
  {
    id: 6,
    title: "Campaign Pro",
    subtitle: "Marketing Campaign",
    desktopImage:
      "https://images.unsplash.com/photo-1498069781484-0f7b7e690a7a?w=1200&q=80",
    mobileImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
    categories: ["Digital Marketing", "Website Design & Development"],
    description: "Multi-channel campaign with landing pages and analytics.",
  },
];
export default function Work() {
  const [active, setActive] = useState("All");
  const filtered = projects.filter((p) =>
    active === "All" ? true : p.categories.includes(active)
  );
  return (
    <section className="text-gray-600 body-font bg-[#F0F9FF]">
      <div className="container px-6 md:px-10 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-12 md:mb-20">
          <h2 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-black">
            Portfolio
          </h2>
          <h1 className="sm:text-6xl text-4xl md:text-7xl lg:text-8xl font-bold title-font mb-4 text-[#003140] leading-tight">
            Our Works
          </h1>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-12 ">
          {CATEGORIES.map((cat) => {
            const isActive = cat === active;
            return (
              <button
                key={cat}
                className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#003140] text-white border border-black hover:bg-[#004053] hover:border-[#004053]"
                    : "bg-transparent text-[#003140] border border-black hover:bg-[#003140] hover:text-white"
                }`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap -m-4 cursor-pointer">
          {filtered.map((project) => (
            <div key={project.id} className="lg:w-1/3 md:w-1/2 w-full p-4">
              <motion.div
                className="relative group overflow-hidden rounded-2xl h-[360px] md:h-[420px] shadow-xl"
                whileHover="hover"
                initial="rest"
                animate="rest"
                variants={{
                  rest: {},
                  hover: {},
                }}
              >
                {/* Desktop Background Image */}
                <motion.img
                  src={project.desktopImage}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 will-change-transform"
                  variants={{
                    rest: { scale: 1 },
                    hover: { scale: 1.12 }, // Increase zoom to match style
                  }}
                />

                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-400"
                  variants={{
                    rest: { opacity: 0 },
                    hover: { opacity: 1 },
                  }}
                />

                {/* Content Panel */}
                <motion.div
                  className="absolute inset-0 flex items-end"
                  variants={{
                    rest: { opacity: 1 },
                    hover: { opacity: 1 },
                  }}
                >
                  <motion.div
                    className="px-8 py-10 relative z-10 w-full border-4 border-white bg-white/95 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100"
                    variants={{
                      rest: { opacity: 0, y: 32 },
                      hover: { opacity: 1, y: 0 },
                    }}
                  >
                    <h2 className="tracking-widest text-sm title-font font-medium text-[#01AFED] mb-1">
                      {project.subtitle.toUpperCase()}
                    </h2>
                    <h1 className="title-font text-xl md:text-2xl font-bold text-gray-900 mb-3">
                      {project.title}
                    </h1>
                    <p className="leading-relaxed text-sm md:text-base">
                      {project.description}
                    </p>
                  </motion.div>
                </motion.div>

                {/* Mobile Image (overlapping) */}
                <motion.img
                  src={project.mobileImage}
                  alt={`${project.title} mobile`}
                  className="absolute left-6 bottom-6 w-28 md:w-36 rounded-xl shadow-2xl border-4 border-white object-cover transition-transform duration-500 will-change-transform"
                  variants={{
                    rest: { y: 0, scale: 1 },
                    hover: { y: -20, scale: 1.05 },
                  }}
                />
              </motion.div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-5 pb-6">
          <button className="px-6 py-1 text-gray-400 border border-gray-400 rounded-md font-medium cursor-pointer ">
            load more
          </button>
        </div>
        <div className="flex justify-center gap-3 py-4">
          <Link href="/contact">
            <button className="inline-flex items-center gap-2 bg-[#003140] hover:bg-[#01455a] text-white font-semibold tracking-wider py-3 px-7 rounded-xs transition-all duration-300 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="white"
                viewBox="0 0 24 24"
                width="20"
                height="20"
              >
                <path d="M10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 0 1 1 1v3h-2V7h-3v2H9V7H6v3H4V7a1 1 0 0 1 1-1h3V4a2 2 0 0 1 2-2zm0 4h4V4h-4v2z" />
                <path d="M4 11h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7zm7 2v2h2v-2h-2z" />
              </svg>
              HIRE&nbsp;US
            </button>
          </Link>
          <Link href="/contact">
            <button className="relative cursor-pointer py-3.5 px-8 text-center font-barlow inline-flex justify-center text-base uppercase text-white rounded-lg border-solid transition-transform duration-300 ease-in-out group outline-offset-4 focus:outline focus:outline-2 focus:outline-white focus:outline-offset-4 overflow-hidden">
              <span className="relative z-20 text-black">CONTACT US</span>
              <span className="absolute left-[-75%] top-0 h-full w-[50%] bg-white/20 rotate-12 z-10 blur-lg group-hover:left-[125%] transition-all duration-1000 ease-in-out"></span>
              <span className="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#003140] absolute h-[20%] rounded-tl-lg border-l-2 border-t-2 top-0 left-0"></span>
              <span className="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#003140] absolute group-hover:h-[90%] h-[60%] rounded-tr-lg border-r-2 border-t-2 top-0 right-0"></span>
              <span className="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#003140] absolute h-[60%] group-hover:h-[90%] rounded-bl-lg border-l-2 border-b-2 left-0 bottom-0"></span>
              <span className="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#003140] absolute h-[20%] rounded-br-lg border-r-2 border-b-2 right-0 bottom-0"></span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
