"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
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
const page = () => {
  const [active, setActive] = useState("All");
  const filtered = projects.filter((p) =>
    active === "All" ? true : p.categories.includes(active)
  );
  return (
    <div>
      <Navbar />
      <section
        className="relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://png.pngtree.com/png-vector/20221003/ourmid/pngtree-business-people-working-together-in-team-png-image_6236273.png')",
        }}
      >
        <div className="absolute inset-0 bg-[#003140]/80"></div>
        <div className="relative container mx-auto flex flex-col items-center justify-center h-[80vh] text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Our Work</h1>
        </div>
      </section>
      <section className="text-gray-600 body-font bg-[#F0F9FF]">
        <div className="container px-20 md:px-10 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-12 md:mb-20">
            <h2 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-black">
              Portfolio
            </h2>
            <h1 className="sm:text-6xl text-4xl md:text-7xl lg:text-8xl font-bold title-font mb-4 text-[#003140] leading-tight">
              Our Works
            </h1>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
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
                >
                  <motion.img
                    src={project.desktopImage}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.12 },
                    }}
                  />

                  <motion.div
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300"
                    variants={{
                      rest: { opacity: 0 },
                      hover: { opacity: 1 },
                    }}
                  />

                  <motion.div className="absolute inset-0 flex items-end">
                    <motion.div
                      className="px-8 py-10 relative z-10 w-full border-4 border-white bg-white/95 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100"
                      variants={{
                        rest: { opacity: 0, y: 32 },
                        hover: { opacity: 1, y: 0 },
                      }}
                    >
                      <h2 className="tracking-widest text-sm font-medium text-[#01AFED] mb-1">
                        {project.subtitle.toUpperCase()}
                      </h2>
                      <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                        {project.title}
                      </h1>
                      <p className="leading-relaxed text-sm md:text-base">
                        {project.description}
                      </p>
                    </motion.div>
                  </motion.div>

                  <motion.img
                    src={project.mobileImage}
                    alt={`${project.title} mobile`}
                    className="absolute left-6 bottom-6 w-28 md:w-36 rounded-xl shadow-2xl border-4 border-white object-cover transition-transform duration-500"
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
            <button className="px-6 py-1 text-gray-400 border border-gray-400 rounded-md font-medium cursor-pointer">
              load more
            </button>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-20 py-24 md:flex-row flex-col items-center">
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
            <img
              className="object-cover object-center rounded-xl"
              alt="hero"
              src="https://techempire.co/wp-content/uploads/2021/06/image-3.jpg"
            />
          </div>
          <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
            <span className="font-bold text-[#003140]">Our Work</span>
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-bold text-gray-900 py-3">
              Why we are always best in the business?
            </h1>
            <p className="mb-8 leading-relaxed w-[90%]">
              Tech Empire Inc. is a software development agency that offers
              multiple services related to website development, mobile app
              development, logo design and digital marketing. We believe in
              producing a well-designed website and in delivering lucrative
              services based on your personal vision. We make sure you are able
              to build customers and generate high revenue as our hardworking
              team gives their best to make your brand unique and appealing.
            </p>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font bg-white py-20">
        <div className="container mx-auto">
          <div className="flex flex-col text-center w-full mb-20">
            <span className="text-[#003140] font-semibold text-lg tracking-widest">
              Working Process
            </span>
            <h1 className="sm:text-5xl text-2xl font-bold title-font text-gray-900 mt-3">
              How It Works
            </h1>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 lg:w-1/4 md:w-1/2 w-full text-center">
              <img
                alt="process step 1"
                className="w-full rounded-xl h-52 object-contain mb-6"
                src="https://techempire.co/wp-content/uploads/2021/07/image-20.jpg"
              />
              <h2 className="text-xl font-bold text-[#003140] mb-3">
                We discuss all requirements
              </h2>
              <p className="text-gray-600 leading-relaxed">
                The first step in the web development process consists of
                discussions. We gather all the relevant information.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 lg:w-1/4 md:w-1/2 w-full text-center">
              <img
                alt="process step 2"
                className="w-full rounded-xl h-52 object-contain mb-6"
                src="https://techempire.co/wp-content/uploads/2021/07/image-21.jpg"
              />
              <h2 className="text-xl font-bold text-[#003140] mb-3">
                Development of prototype
              </h2>
              <p className="text-gray-600 leading-relaxed">
                This stage involves planning, brainstorming and initial
                development. They start working on the website.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 lg:w-1/4 md:w-1/2 w-full text-center">
              <img
                alt="process step 3"
                className="w-full rounded-xl h-52 object-contain mb-6"
                src="https://techempire.co/wp-content/uploads/2021/07/image-22.jpg"
              />
              <h2 className="text-xl font-bold text-[#003140] mb-3">
                Going live
              </h2>
              <p className="text-gray-600 leading-relaxed">
                The team makes minor tweaks to make the website perfect. After
                approval, the website goes live.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default page;
