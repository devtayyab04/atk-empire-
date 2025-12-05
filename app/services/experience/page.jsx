import React from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";

const page = () => {
  return (
    <div>
      <Navbar />
      <section
        className="relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.shutterstock.com/image-photo/top-view-cute-modern-desk-600nw-2408052957.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#003140]/80"></div>
        <div className="relative container mx-auto flex flex-col items-center justify-center h-[80vh] text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Experience Design
          </h1>
          <p className="text-1x  font-medium">
            We’re a leading & creative top design agency
          </p>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-6 sm:px-10 lg:px-20 xl:px-40 py-16 md:py-24">
          <div className="lg:flex-grow md:w-1/2 md:pr-12 flex flex-col md:items-start md:text-left items-center text-center">
            <h1 className="title-font font-bold text-[#003140] text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Tech Empire Inc. Web
              <br className="hidden lg:inline-block" />
              Development Company
              <br className="hidden lg:inline-block" />
              California is an Innovative
              <br className="hidden lg:inline-block" />
              Way to Success.
            </h1>

            <p className="mt-4 mb-6 text-base sm:text-lg md:text-lg leading-relaxed">
              Tech Empire Inc. is a leading California web development company
              that provides various custom web development services throughout
              the UAE and California. Every project at Tech Empire Inc., a web
              development company in California, is tailored to your website’s
              customers and target audience. Your online presence will rise to
              the next level due to our team’s extensive knowledge of the latest
              technology and trends.
            </p>

            <p className="mb-6 text-base sm:text-lg md:text-lg leading-relaxed">
              Therefore, you have come to the right place if you are looking for
              Custom Web Development Services in California that can tackle your
              challenging project! The dedicated team at Tech Empire Inc. Web
              Development Company California can provide you with the best
              Website Development solutions in Dubai and throughout the UAE.
            </p>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto px-6 lg:px-28 py-12 md:py-20 lg:py-28 flex flex-col items-center">
          <img
            className="w-full sm:w-4/5 md:w-3/5 lg:w-[75%] mb-12 object-cover object-center rounded-lg shadow-lg"
            alt="Tech Empire Web Development"
            src="https://techempire.co/wp-content/uploads/2023/03/website-design-services-04.jpg"
          />
          <div className="max-w-5xl text-left">
            <h1 className="font-extrabold text-[#003140] text-4xl sm:text-5xl lg:text-[52px] leading-tight tracking-tight mb-8">
              Tech Empire Inc. Web Development Agency – ‘Dreams to Reality’ –
              <span className="block">
                Tech Empire Inc. Believes in the Supremacy of Concepts!
              </span>
            </h1>

            <p className="text-lg leading-relaxed text-gray-700 max-w-4xl">
              Tech Domain California Web Improvement Office has an innovative
              and shrewd conveyance process for each task and the majority of
              our interaction starts from research and conceptualizing. Let’s
              get into the specifics of our web development procedure.
            </p>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font bg-gray-100">
        <div className="container px-8 md:px-16 lg:px-24 py-20 mx-auto">
          <div className="flex flex-wrap -m-6">
            <div className="p-6 md:w-1/3 w-full">
              <h2 className="text-[#000D44] font-bold text-2xl mb-6 leading-tight">
                1. Explore – While Others Talk, We Listen!
              </h2>
              <img
                className="rounded-lg w-full h-64 object-cover object-center"
                src="https://techempire.co/wp-content/uploads/2023/03/website-design-services-05.jpg"
              />
              <p className="text-lg mt-6 leading-relaxed text-gray-700">
                The most crucial step in our procedure is this: You are heard by
                us. As a Custom Web Development Services group, we know that
                knowing where you are now and where you want to be is the
                foundation of any excellent web design. To create a
                one-of-a-kind masterpiece for you, our dedicated team gathers
                information about your company, target audience, competitive
                environment, and primary objectives.
              </p>
            </div>

            <div className="p-6 md:w-1/3 w-full">
              <h2 className="text-[#000D44] font-bold text-2xl mb-6 leading-tight">
                2. Brain Storming – Giving Life to Thoughts
              </h2>
              <img
                className="rounded-lg w-full h-64 object-cover object-center"
                src="https://techempire.co/wp-content/uploads/2023/03/website-design-services-06.jpg"
              />
              <p className="text-lg mt-6 leading-relaxed text-gray-700">
                We work with you on a number of issues, such as the best ways to
                build an emotional connection with your ideal customers.
              </p>
            </div>

            <div className="p-6 md:w-1/3 w-full">
              <h2 className="text-[#000D44] font-bold text-2xl mb-6 leading-tight">
                3. Design – A Good Design is more than just a design!
              </h2>
              <img
                className="rounded-lg w-full h-64 object-cover object-center"
                src="https://techempire.co/wp-content/uploads/2023/03/website-design-services-07.jpg"
              />
              <p className="text-lg mt-6 leading-relaxed text-gray-700">
                We, collectively of imaginative Web Improvement, work on
                insightful plan methodologies to make a significant encounter
                for your image and its clients. The pre-visualization of your
                design is represented by wireframes and mood boards, followed by
                design mockups and the pixel-perfect finished product. Yes!! We
                never sacrifice quality!
              </p>
            </div>

            <div className="p-6 md:w-1/3 w-full">
              <h2 className="text-[#000D44] font-bold text-2xl mb-6 leading-tight">
                4. Development – We Build It Right!
              </h2>
              <img
                className="rounded-lg w-full h-64 object-cover object-center"
                src="https://techempire.co/wp-content/uploads/2023/03/website-design-services-08.jpg"
              />
              <p className="text-lg mt-6 leading-relaxed text-gray-700">
                Tech Empire Inc. California Web Development employs a team of
                highly skilled programmers to turn your website design into
                flawless development. In order to provide you with the most
                functional solution for your project, we create bespoke
                solutions for various platforms.
              </p>
            </div>

            <div className="p-6 md:w-1/3 w-full">
              <h2 className="text-[#000D44] font-bold text-2xl mb-6 leading-tight">
                5. Testing – Your Success is Our Responsibility!
              </h2>
              <img
                className="rounded-lg w-full h-64 object-cover object-center"
                src="https://techempire.co/wp-content/uploads/2023/03/website-design-services-09.jpg"
              />
              <p className="text-lg mt-6 leading-relaxed text-gray-700">
                Before smoothly launching your product onto the Internet, our
                team completes the final output, runs the final checklists, and
                performs numerous QA tasks.
              </p>
            </div>

            <div className="p-6 md:w-1/3 w-full">
              <h2 className="text-[#000D44] font-bold text-2xl mb-6 leading-tight">
                6. Launch – Now the Action Begins!
              </h2>
              <img
                className="rounded-lg w-full h-64 object-cover object-center"
                src="https://techempire.co/wp-content/uploads/2023/03/website-design-services-10.jpg"
              />
              <p className="text-lg mt-6 leading-relaxed text-gray-700">
                As a creative Web Development team, we work on thoughtful design
                strategies to make your brand and its customers’ experiences
                meaningful. The pre-visualization of your design is depicted in
                wireframes and mood boards, followed by design mockups and the
                pixel-perfect finished product. Yes!! We never sacrifice
                quality!
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex flex-col md:flex-row items-center  py-10">
          <div className="w-5/6 md:w-1/2 lg:max-w-lg mb-10 md:mb-0 flex justify-center">
            <img
              className="object-cover object-center rounded"
              alt="hero"
              src="http://techempire.co/wp-content/uploads/2023/03/website-design-services-11.jpg"
            />
          </div>
          <div className="w-full md:w-1/2 lg:flex-grow lg:pl-24 md:pl-16 px-10 flex flex-col items-center md:items-start text-center md:text-left">
            <p className="mb-8 leading-relaxed">
              Everyone needs a professionally designed website in today’s
              competitive market that can help your business gain visibility,
              awareness, and credibility. The question, though, is how to select
              an effective web development company.
            </p>
            <p className="mb-8 leading-relaxed">
              Tech Empire Inc. assists you in making the best decision for your
              brand. Simply contact our California experts in web development
              right away! +1234 5670 9700 Tech Empire Inc. ensures that each
              client receives web development services that are appropriate for
              their business requirements and cost-effective.
            </p>
            <p className="mb-8 leading-relaxed">
              To help your business stand out from the crowd, our dedicated team
              of specialists always thinks outside the box.
            </p>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container px-30 py-20 mx-auto">
          <div className="flex flex-col text-center w-full mb-16">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              We offer the following along with the array of high-end custom web
              design and development services
            </h1>
          </div>
          <div className="flex flex-wrap justify-center -m-4 text-center">
            <div className="p-4 lg:w-1/6 md:w-1/3 w-1/2">
              <div>
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/website-design-01-1.svg"
                  className="mx-auto mb-4 w-20 h-20"
                />
                <p className="text-gray-900 font-semibold">
                  Domain Name & Web Hosting
                </p>
              </div>
            </div>
            <div className="p-4 lg:w-1/6 md:w-1/3 w-1/2">
              <div>
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/website-design-02-1.svg"
                  className="mx-auto mb-4 w-20 h-20"
                />
                <p className="text-gray-900 font-semibold">
                  Content Creation / Content Writing
                </p>
              </div>
            </div>
            <div className="p-4 lg:w-1/6 md:w-1/3 w-1/2">
              <div>
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/website-design-03-1.svg"
                  className="mx-auto mb-4 w-20 h-20"
                />
                <p className="text-gray-900 font-semibold">
                  Responsive Website Design
                </p>
              </div>
            </div>
            <div className="p-4 lg:w-1/6 md:w-1/3 w-1/2">
              <div>
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/website-design-04-1.svg"
                  className="mx-auto mb-4 w-20 h-20"
                />
                <p className="text-gray-900 font-semibold">
                  CMS (Content Management)
                </p>
              </div>
            </div>
            <div className="p-4 lg:w-1/6 md:w-1/3 w-1/2">
              <div>
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/website-design-05-1.svg"
                  className="mx-auto mb-4 w-20 h-20"
                />
                <p className="text-gray-900 font-semibold">
                  Blog Creation (WordPress)
                </p>
              </div>
            </div>
            <div className="p-4 lg:w-1/6 md:w-1/3 w-1/2">
              <div>
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/website-design-06-1.svg"
                  className="mx-auto mb-4 w-20 h-20"
                />
                <p className="text-gray-900 font-semibold">
                  CRM & Social Media Integrations
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font bg-white py-20">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-10 px-6 lg:px-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Why Count on{" "}
              <span className="text-[#003140]">Tech Empire Inc.</span> <br />
              Web Design & <br /> Development?
            </h2>
            <Link href="/contact">
              <button className="inline-flex items-center justify-center bg-[#003140] hover:bg-[#02465b] text-white font-semibold text-lg px-6 py-3 rounded-md transition duration-300 cursor-pointer">
                Get A FREE Quoт <FaArrowRight className="ml-2" />
              </button>
            </Link>
          </div>
          <div className="flex-1 md:pl-10 text-gray-700 px-10">
            <p className="mb-5 leading-relaxed">
              Tech Domain Web Advancement Organization California furnishes
              California with responsive, superior execution site improvement
              that you will revere! Tech Empire Inc. , based in California,
              creates unique, robust, and fully functional websites at very
              affordable prices. Tech Empire Inc. combines stunning beauty with
              cutting-edge technology and contemporary design trends.
            </p>
            <p className="mb-5 leading-relaxed">
              Tech Empire Inc. Web Development Company California offers
              responsive website development that is both fast and beautiful in
              California. In California, Tech Empire Inc. creates unique,
              robust, and fully functional websites at very reasonable prices.
            </p>
            <p className="mb-5 leading-relaxed">
              Tech Empire Inc. is a stunning and up-to-date video game that
              combines cutting-edge technology with cutting-edge design trends.
            </p>
            <div>
              <h3 className="text-black font-semibold mb-3">
                Our Core Features are:
              </h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Retina-ready graphics & images</li>
                <li>Cross-web browsers compatible</li>
                <li>Highly optimized for breathtaking performance</li>
                <li>Responsive Layouts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default page;
