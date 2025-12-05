import React from "react";

const Empower = () => {
  return (
    <section className="relative bg-[#0F2C36] text-white py-20 px-6 lg:px-16 overflow-hidden">
      <div
        className="absolute right-0 top-0 h-full w-[55%] bg-no-repeat bg-right bg-contain pointer-events-none"
        style={{
          backgroundImage:
            "url('https://dhrupal.mo.cloudinary.net/images/contentimages/images/brochure_product_info.png')",
        }}
      />
      <div className="absolute right-0 top-0 h-full w-[55%] bg-[#0F2C36]/85 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl sm:text-5xl font-semibold text-center lg:text-left leading-tight tracking-wide mb-12">
          Empowering your digital success
          <br className="hidden sm:block" />
          with the best solutions
        </h2>
        <div
          className="space-y-6 text-gray-300 text-lg leading-relaxed 
                        text-center lg:text-left max-w-3xl"
        >
          <p>
            Tech Empire Inc. is a leading software development company
            specializing in custom digital solutions for businesses of all
            sizes. Our expert developers, designers, and marketers work
            tirelessly to create high-quality software that drives results and
            accelerates growth. We always have an upper hand in software
            development compared to the other San Diego Software Companies. From
            website and mobile app development to logo design and digital
            marketing, custom software development company California provides
            comprehensive services that help businesses establish a solid online
            presence and stay ahead of the competition.
          </p>
          <p>
            At Tech Empire Inc., we pride ourselves on understanding our
            client's unique needs and providing tailored solutions that align
            with their business objectives. Our team of professionals leverages
            cutting-edge technology and innovative methodologies to build
            scalable, secure, and easy-to-maintain software.
          </p>
          <p>
            With a focus on delivering exceptional customer experience, we
            ensure that our clients achieve their goals and exceed their
            expectations. We always standout from the California Software
            Companies, as we hold the expertise in software development
            California to provide you with ultimate solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Empower;
