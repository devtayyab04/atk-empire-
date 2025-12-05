"use client";
import React from "react";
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
            "url('https://png.pngtree.com/png-vector/20220102/ourmid/pngtree-effortless-elearning-distance-education-with-laptop-and-internet-vector-png-image_41666340.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#003140]/80"></div>
        <div className="relative container mx-auto flex flex-col items-center justify-center h-[80vh] text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Blogs</h1>
        </div>
      </section>
      <section className="text-gray-600 body-font bg-white px-20 py-30">
        <div className="container mx-auto ">
          <div className="flex flex-wrap -m-4">
            {[
              {
                img: "https://techempire.co/wp-content/uploads/2021/07/image-20.jpg",
                title:
                  "We discuss all requirements for Custom Software Development?",
              },
              {
                img: "https://techempire.co/wp-content/uploads/2021/07/image-21.jpg",
                title: "Development of Prototype for Software Businesses",
              },
              {
                img: "https://techempire.co/wp-content/uploads/2021/07/image-22.jpg",
                title: "Going Live – Deploying Software the Smart Way",
              },
              {
                img: "https://techempire.co/wp-content/uploads/2021/07/image-20.jpg",
                title:
                  "We discuss all requirements for Custom Software Development?",
              },
              {
                img: "https://techempire.co/wp-content/uploads/2021/07/image-21.jpg",
                title: "Development of Prototype for Software Businesses",
              },
              {
                img: "https://techempire.co/wp-content/uploads/2021/07/image-22.jpg",
                title: "Going Live – Deploying Software the Smart Way",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="p-4 md:w-1/3 transition-all duration-500
          hover:scale-[1.03] hover:shadow-xl cursor-pointer"
              >
                <div className="h-full bg-white rounded-2xl border overflow-hidden">
                  <img
                    src={card.img}
                    alt="blog"
                    className="lg:h-48 md:h-44 w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />

                  <div className="p-6">
                    <p className="text-[#003140] text-sm flex items-center gap-2">
                      <span>📅 October 25, 2023</span>
                      <span className="text-gray-400">/</span>
                      <span className="text-[#003140] font-medium">Blog</span>
                    </p>

                    <h2 className="text-lg font-bold text-[#003140] mt-3">
                      {card.title}
                    </h2>

                    <p className="mt-5 font-semibold text-[#003140] underline underline-offset-4">
                      Read More
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default page;
