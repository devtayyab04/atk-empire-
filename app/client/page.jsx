import React from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
const page = () => {
  return (
    <div>
      <Navbar />
      <section
        className="relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-vector/network-connection-with-connect-people-icons-lines-dots-global-communication-background-design_618588-1082.jpg?semt=ais_hybrid&w=740&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-[#003140]/80"></div>
        <div className="relative container mx-auto flex flex-col items-center justify-center h-[80vh] text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Clientele
          </h1>
        </div>
      </section>
      <section className="text-gray-600 body-font bg-white">
        <div className="container px-15 py-10 mx-auto">
          <div className="flex flex-wrap -m-2">
            {[
              "https://techempire.co/wp-content/uploads/2020/12/23.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/22.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/21.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/19.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/20.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/18.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/17.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/16.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/15.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/14.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/12.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/13.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/10-2.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/11-1.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/9-2.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/8-2.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/7-2.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/6-5.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/4-7.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/5-5.jpg ",
              "https://techempire.co/wp-content/uploads/2020/12/3-8.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/2-12.jpg",
              "https://techempire.co/wp-content/uploads/2020/12/1-15.jpg",
            ].map((src, index) => (
              <div key={index} className="lg:w-1/4 md:w-1/2 p-4 w-full">
                <div className="block relative h-48 rounded overflow-hidden bg-white ">
                  <img
                    alt="logo"
                    className="object-contain object-center w-full h-full "
                    src={src}
                  />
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
