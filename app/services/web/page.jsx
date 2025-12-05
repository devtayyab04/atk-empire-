import React from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import Link from "next/link";

const page = () => {
  return (
    <div>
      <Navbar />
      <section
        class="relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://ewscripps.brightspotcdn.com/dims4/default/d840abe/2147483647/strip/true/crop/640x360+0+60/resize/1200x675!/quality/90/?url=http%3A%2F%2Fsharing.kshb.com%2Fsharescnn%2Fphoto%2F2016%2F10%2F22%2F1477150007_48507015_ver1.0_640_480.jpg')",
        }}
      >
        <div class="absolute inset-0 bg-[#003140]/80"></div>
        <div class="relative container mx-auto flex flex-col items-center justify-center h-[80vh] text-center text-white px-4">
          <h1 class="text-5xl md:text-6xl font-extrabold mb-4">
            Web & Mobile Apps
          </h1>
          <p class="text-1x  font-medium">
            We develope responsive website and mobile apps
          </p>
        </div>
      </section>
      <section class="text-gray-600 body-font bg-white">
        <div class="container mx-auto px-6 lg:px-16 py-20">
          <div class="flex flex-col text-center w-full mb-20">
            <h1 class="text-4xl sm:text-6xl lg:text-7xl font-bold text-black mb-6">
              Where vision meets expertise.
            </h1>
            <p class="text-gray-500 text-lg leading-relaxed max-w-5xl mx-auto">
              You have arrived at the perfect place if your company requires an
              expansion using the most recent mobile technologies. The
              California-based Tech Empire Inc., a Mobile App Development
              Company, is available to help. Every business needs mobile
              application development services enhanced with the most recent
              technological breakthroughs because, as you are aware, the entire
              globe is constantly developing in technology. We offer iOS and
              Android mobile application development services as a top mobile
              app development company in California, ideally enabling you to
              reach customers on their preferred mobile platforms.
            </p>
          </div>
          <div class="flex flex-wrap items-center justify-between text-center px-20">
            <div class="w-full md:w-1/3 mb-10 md:mb-0 md:text-left text-center ">
              <h2 class="text-2xl font-bold text-[#001D70] mb-3">
                We are Experts of <br /> Native Frameworks & <br /> Hybrid
                Platforms
              </h2>
              <p class="text-gray-500 mb-6">
                Developing High Performance & <br />
                Highly Interactive Mobile <br />
                Applications
              </p>
              <Link href="/contact">
                <button class="bg-[#003140] hover:bg-[#003d4f] text-white font-medium rounded-md px-12 py-2  tracking-wide transition cursor-pointer">
                  Build Your App → <br /> With Us
                </button>
              </Link>
            </div>
            <div class="flex flex-wrap justify-center md:justify-between md:w-2/3  ">
              <div class="flex flex-col items-center w-32">
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-01-1.svg"
                  alt="iOS"
                  class="w-12 mb-3"
                />
                <p>
                  iOS Mobile <br /> Applications
                </p>
              </div>
              <div class="flex flex-col items-center w-32">
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-02-1.svg"
                  alt="Android"
                  class="w-12 mb-3"
                />
                <p>
                  Android Mobile <br /> Applications
                </p>
              </div>
              <div class="flex flex-col items-center w-32">
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-05-1-1.svg"
                  alt="Hybrid"
                  class="w-12 mb-3"
                />
                <p>
                  Hybrid / Cross <br /> Platform <br /> Applications
                </p>
              </div>
              <div class="flex flex-col items-center w-32">
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-03-1-1.svg"
                  alt="Enterprise"
                  class="w-12 mb-3"
                />
                <p>
                  Enterprise App <br /> Developments
                </p>
              </div>
              <div class="flex flex-col items-center w-32">
                <img
                  src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-04-1-1.svg"
                  alt="IoT"
                  class="w-12 mb-3"
                />
                <p>
                  IOT Devices <br /> Developments
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="text-gray-600 body-font">
        <div class="container mx-auto flex py-24 md:flex-row flex-col items-center">
          <div class="lg:max-w-md lg:w-full md:w-1/1 w-5/6 mb-10 md:mb-0 flex justify-center">
            <img
              class="object-contain object-center"
              alt="hero"
              src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-01.png"
              style={{ width: "400px", height: "auto" }}
            />
          </div>
          <div class="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center px-10">
            <p class="mb-8 leading-relaxed">
              Tech Empire Inc., one of California’s best custom mobile app
              development firms, provides bespoke development services. Our team
              of the best mobile app developers in the business makes
              sophisticated and gorgeous cross-platform apps for your company.
              Tech Empire Inc. delivers the best user-centered digital goods for
              iOS and Android platforms, and we guarantee that our iOS and
              Android apps are optimized for each platform.
            </p>
            <div class="flex justify-center gap-10 px-10 mt-5 pb-20">
              <div class="flex flex-col items-center text-center max-w-[200px]">
                <div class="bg-[#00B4F0] rounded-full p-3 mb-4">
                  <img
                    src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-06-1-1.svg"
                    alt="Modern Design"
                    class="w-8 h-8"
                  />
                </div>
                <p class="text-gray-700 font-medium">
                  Modern & Tailor-
                  <br />
                  Made Design
                </p>
              </div>

              <div class="flex flex-col items-center text-center max-w-[200px]">
                <div class="bg-[#00B4F0] rounded-full p-3 mb-4">
                  <img
                    src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-07-1.svg"
                    alt="Rapid Agile"
                    class="w-8 h-8"
                  />
                </div>
                <p class="text-gray-700 font-medium">
                  Rapid Agile
                  <br />
                  Development
                  <br />
                  Methodology
                </p>
              </div>

              <div class="flex flex-col items-center text-center max-w-[200px]">
                <div class="bg-[#00B4F0] rounded-full p-3 mb-4">
                  <img
                    src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-08-1-1.svg"
                    alt="Latest Features"
                    class="w-8 h-8"
                  />
                </div>
                <p class="text-gray-700 font-medium">
                  Latest Features &<br />
                  In-app Purchase
                </p>
              </div>

              <div class="flex flex-col items-center text-center max-w-[200px]">
                <div class="bg-[#00B4F0] rounded-full p-3 mb-4">
                  <img
                    src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-09-1.svg"
                    alt="Scalable"
                    class="w-8 h-8"
                  />
                </div>
                <p class="text-gray-700 font-medium">
                  4X Faster,
                  <br />
                  Scalable & Secure
                </p>
              </div>

              <div class="flex flex-col items-center text-center max-w-[200px]">
                <div class="bg-[#00B4F0] rounded-full p-3 mb-4">
                  <img
                    src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-icon-10-1-1.svg"
                    alt="Quality"
                    class="w-8 h-8"
                  />
                </div>
                <p class="text-gray-700 font-medium">
                  Quality & On-Time
                  <br />
                  Delivery
                  <br />
                  Commitment
                </p>
              </div>
            </div>
            <Link href="/work">
              <button class="bg-[#003140] hover:bg-[#00465b] text-white font-semibold rounded-md px-8 py-4 text-base tracking-wide transition cursor-pointer ">
                To View Our Portfolio, Get In Touch →
              </button>
            </Link>
          </div>
        </div>
      </section>
      {/* dynamic data from backend  */}
      <section class="text-gray-600 body-font bg-white">
        <div class="container mx-auto px-10 lg:px-20 py-24">
          <div class="flex flex-wrap justify-center gap-10">
            {/* Card 1 */}
            <div class="w-full md:w-[45%]">
              <h2 class="text-2xl lg:text-3xl font-bold text-[#003140] mb-4 text-center md:text-left">
                Native App Development
              </h2>
              <div class="border-2 border-gray-200 border-opacity-60 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img
                  class="h-[320px] w-full object-cover object-center"
                  src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-02.jpg"
                  alt="Native App Development"
                />
                <div class="p-8">
                  <p class="leading-relaxed text-gray-700">
                    Our expert mobile app developers create faultless
                    cross-platform native apps that work on iOS and Android
                    devices from a single code base for native app development.
                    These apps are created using React Native code, yet they
                    have a native feel to them that is similar to native apps
                    created in Java or Swift. This method of react native coding
                    expedites the creation of mobile applications for both iOS
                    and Android using the same platform.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div class="w-full md:w-[45%]">
              <h2 class="text-2xl lg:text-3xl font-bold text-[#003140] mb-4 text-center md:text-left">
                Hybrid App Development
              </h2>
              <div class="border-2 border-gray-200 border-opacity-60 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img
                  class="h-[320px] w-full object-cover object-center"
                  src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-03.jpg"
                  alt="Hybrid App Development"
                />
                <div class="p-8">
                  <p class="leading-relaxed text-gray-700">
                    Cross-Platform app development with pre-built APIs costs 30%
                    less than native app development. The key driving force
                    behind the reduction in app rollout time is the use of the
                    same degree of expertise required for web application
                    development. With hybrid app development, web app code is
                    wrapped in a native app framework, like PhoneGap, to make it
                    easier to deliver web apps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="text-gray-600 body-font">
        <div class="container mx-auto flex px-30 py-24 md:flex-row flex-col items-center">
          {/* LEFT CONTENT */}
          <div class="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
              iOS App Development
              <br class="hidden lg:inline-block" /> California
            </h1>

            <p class="mb-8 leading-relaxed w-[80%]">
              iOS, which is redefining what can be done with a single mobile
              device, is the world’s most advanced mobile platform. The iPhone
              and iPad have gained a large following and are now regarded as the
              most sought-after electronic devices in all of California and the
              United Arab Emirates. The Apple iPhone clients are developing year
              over year. It is only natural for you to want to provide this
              large user base with your solutions! Right?
            </p>

            <p class="mb-8 leading-relaxed w-[80%]">
              Tech Empire Inc. iOS App Development California is a top-rated
              mobile application development company that creates modern,
              user-friendly iOS mobile apps for your brand or services to ensure
              your presence in the rapidly expanding mobile app market.
            </p>

            <p class=" leading-relaxed w-[80%]">
              Tech Empire’s Inc iOS app developers are skilled in Apple’s
              development tools and guidelines and the Swift and Objective-C
              programming languages to deliver flawless iOS apps for iPhones and
              iPads.
            </p>

            {/* 🌟 Latest Technologies (INSIDE SAME SECTION) */}
            <div class="w-full mt-10 px-10 ">
              <h2 class="text-2xl sm:text-2xl font-extrabold  text-[#071B61] text-center mb-5 ">
                Latest Technologies
              </h2>

              <div class="flex flex-wrap justify-center text-center">
                {[
                  {
                    img: "https://img.icons8.com/color/96/000000/imessage.png",
                    label: "iMessage Apps",
                  },
                  {
                    img: "https://techempire.co/wp-content/uploads/2023/03/iOS-07.png ",
                    label: "iBeacon",
                  },
                  {
                    img: "https://img.icons8.com/color/96/000000/add-shopping-cart--v2.png",
                    label: "In-App Purchase",
                  },
                  {
                    img: "https://img.icons8.com/color/96/000000/phone.png",
                    label: "CallKit",
                  },
                  {
                    img: "https://img.icons8.com/color/96/000000/apple-watch-apps.png",
                    label: "Apple Watch",
                  },
                  {
                    img: "https://img.icons8.com/color/96/000000/swift.png",
                    label: "Swift",
                  },
                  {
                    img: "https://img.icons8.com/color/96/000000/mac-os.png",
                    label: "Objective-C",
                  },
                  {
                    img: "https://img.icons8.com/color/96/000000/xcode.png",
                    label: "XCode 8",
                  },
                  {
                    img: "https://img.icons8.com/color/96/000000/react-native.png",
                    label: "React Native",
                  },
                  {
                    img: "https://img.icons8.com/color/96/000000/fingerprint.png",
                    label: "Touch ID",
                  },
                ].map((tech, index) => (
                  <div
                    key={index}
                    class="w-1/2 sm:w-1/3 md:w-1/5 p-2 flex flex-col items-center"
                  >
                    <img
                      src={tech.img}
                      alt={tech.label}
                      class="w-15 h-15 mb-3"
                    />
                    <p class="text-gray-800 text-base font-medium leading-tight">
                      {tech.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div class="lg:max-w-80 lg:w-full md:w-1/2 w-1/6">
            <img
              class="object-cover object-center rounded"
              alt="hero"
              src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-04.png"
            />
          </div>
        </div>
      </section>
      <section class="text-gray-600 body-font">
        <div class="container mx-auto flex px-20 py-24 md:flex-row flex-col items-center">
          <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
            <img
              class="object-cover object-center rounded "
              alt="hero"
              src="https://techempire.co/wp-content/uploads/2023/03/mobile-app-05.png"
            />
          </div>
          <div class="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
            <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-[#003140]">
              Android Apps Development
              <br class="hidden lg:inline-block" />
              California
            </h1>
            <p class="mb-8 leading-relaxed">
              Android has empowered millions of devices, and California is
              leading the digital transformation. Android has done right by
              being an operational phase of the advanced age, particularly in
              Center East. California-based Tech Empire Inc. professional
              Android mobile app developers have developed cutting-edge custom
              Android applications that are fully compatible with Android
              smartphones and tablets and incorporate creativity and
              productivity.
            </p>
            <p class="mb-8 leading-relaxed">
              To make your million-dollar idea a reality, we offer California’s
              best Android app development, from concept to completion and
              post-maintenance. We create mobile apps that can help your
              business grow globally by following a straightforward but
              effective method.
            </p>
            <p class="mb-8 leading-relaxed">
              In addition to giving you access to many users, Android apps are
              easy to market, work well with other operating systems, and share
              your business in a new way to make money.
            </p>
            <div class="mt-10 ">
              <div class="flex flex-wrap justify-center text-center">
                {[
                  {
                    img: "https://techempire.co/wp-content/uploads/2023/03/android-01.png",
                    label: "Kotlin",
                  },
                  {
                    img: "https://techempire.co/wp-content/uploads/2023/03/android-02.png ",
                    label: "Java",
                  },
                  {
                    img: "https://techempire.co/wp-content/uploads/2023/03/android-04.png",
                    label: "Android Nougat",
                  },
                  {
                    img: "https://techempire.co/wp-content/uploads/2023/03/android-05.png",
                    label: "BLE Device Integration",
                  },
                  {
                    img: "https://techempire.co/wp-content/uploads/2023/03/android-03.png",
                    label: "Android TV",
                  },
                ].map((tech, index) => (
                  <div
                    key={index}
                    class="w-1/2 sm:w-1/3 md:w-1/5 p-2 flex flex-col items-center"
                  >
                    <img
                      src={tech.img}
                      alt={tech.label}
                      class="w-20 h-20 mb-3"
                    />
                    <p class="text-gray-800 text-base font-medium leading-tight">
                      {tech.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="bg-white text-gray-800 py-16 px-5 md:px-10 lg:px-15">
        <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          {/* LEFT SIDE */}
          <div>
            <h2 class="text-2xl md:text-5xl font-bold text-[#003140] mb-6">
              Why Choose Tech Empire Inc.?
            </h2>
            <p class="text-lg text-gray-600 mb-8 leading-relaxed">
              We always find the right balance between quality and your project
              requirements so we can offer the best solution for your particular
              situation.
            </p>

            <div class="text-lg font-semibold text-[#003140] mb-2">
              For Quick Inquiries, Call Our Experts
            </div>
            <p class="text-xl font-bold text-[#003140] mb-2">(858) 321-3321</p>
            <p class="text-lg text-gray-700 mb-8">
              or email at{" "}
              <a
                href="mailto:hello@techempire.co"
                class="text-blue-600 font-medium underline"
              >
                hello@techempire.co
              </a>
            </p>

            <a
              href="#contact"
              class="inline-block bg-[#003140] hover:bg-[#013d4f] text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-md"
            >
              Let’s Create Something Great Together!
            </a>
          </div>

          {/* RIGHT SIDE */}
          <div>
            <p class="text-lg text-gray-600 mb-6">
              We always strike the ideal balance between quality and your
              project requirements to provide you with the most excellent answer
              for your specific circumstance.
            </p>

            <p class="text-lg font-semibold text-[#003140] mb-4">
              There are many of our fundamental characteristics, but these are
              some:
            </p>

            <ul class="space-y-3 text-gray-700 list-disc list-inside">
              <li>
                We use the most recent and emerging technology, Agile
                development methods that save money and time.
              </li>
              <li>
                We have a strong, experienced, and talented in-house team.
              </li>
              <li>We facilitate real-time communication.</li>
              <li>We follow the best coding guidelines and standards.</li>
              <li>We provide project reviews and clickable prototypes.</li>
              <li>Continuous integration and weekly demonstrations.</li>
              <li>Quality commitment with free customer support.</li>
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default page;
