import React from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import Link from "next/link";
const DigitalMarketing = () => {
  return (
    <div>
      <Navbar />
      <section
        className="relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://png.pngtree.com/background/20240413/original/pngtree-illustration-of-social-media-and-digital-marketing-hands-holding-tablet-with-picture-image_8470296.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#003140]/80"></div>
        <div className="relative container mx-auto flex flex-col items-center justify-center h-[80vh] text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Digital Marketing
          </h1>
          <p className="text-1x  font-medium">
            We’re #1 Digital Marketing Agency in California
          </p>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-40 py-24 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="title-font sm:text-6xl text-3xl mb-4 font-bold text-black">
              Who drives digital growth
              <br className="hidden lg:inline-block" />
              through customized
              <br className="hidden lg:inline-block" />
              business strategy.
            </h1>
            <p className="mt-8 mb-6 leading-relaxed text-lg w-[105%]">
              Do any integrated digital marketing techniques work for your
              company? No more concerns! The top digital marketing firm in
              California is Tech Empire Inc. You may achieve your digital goals
              with the support of our devoted and knowledgeable internal digital
              media staff.
            </p>
            <p className="mb-4 leading-relaxed text-lg w-[105%]">
              As a top digital media marketing firm in California, we care about
              results and provide result-driven digital marketing campaigns to
              help you hit your online goals. Your success is our priority
              because, in our eyes, it is also our success. So now is the
              perfect opportunity to build your company online with the help of
              Tech Empire Inc. , a California digital agency. Our digital team,
              which has a wealth of experience in digital marketing, has
              discovered what the California market responds well to.
            </p>
            <p className="mb-4 leading-relaxed text-lg w-[105%]">
              We have assisted countless business entities, including those in
              the B2B, B2C, and e-commerce sectors, just like yours, with
              goal-oriented digital marketing campaigns. We promise to provide
              affordable solutions that will maximize the return on your
              investment.
            </p>
            <p className="mb-6 leading-relaxed text-lg">
              Our digital marketing services for developing businesses include
              the following:
            </p>
          </div>
        </div>
      </section>
      {/* contrainer data from backend */}
      <section className="text-gray-600 body-font bg-gray-100">
        <div className="container mx-auto flex px-20 py-24 md:flex-row flex-col items-center">
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
            <img
              className="object-cover object-center rounded"
              alt="hero"
              src="https://techempire.co/wp-content/uploads/2023/03/digital-marketing-1.png"
            />
          </div>
          <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-[#003140]">
              Google Ads
            </h1>
            <h2>
              Be On TOP In The Competition. Get More Leads and Grow Your
              Business With Us!
            </h2>
            <p className="mb-8 leading-relaxed">
              You can increase your sales and return on investment with one of
              the most seasoned California PPC companies or simply the best
              Google AdWords agency in California. Your ROI and revenues will be
              maximized by our PPC or Google ads management’s customer-centric
              strategies.
            </p>
            <p className="mb-8 leading-relaxed">
              Tech Empire Inc. , the #1 PPC company in California, places your
              website and landing pages at the top of Google’s paid ad rankings
              and produces genuine leads. We work on an infinite number of
              keywords and an infinite number of Californian regions to help
              your business grow with real-time data.
            </p>
            <h3>Results that Matter</h3>
            <p className="mb-8 leading-relaxed">
              Tech Empire Inc. is a top California PPC company and a top Google
              Ads management firm, and we carry out extensive keyword research.
              Your website will rank higher due to this approach in sponsored
              media searches. We run attention-grabbing, market-exclusive,
              targeted, paid marketing campaigns to reach genuine leads. You
              will get the top quickly, thanks to the fast results!
            </p>
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-20 py-16 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-bold text-[#003140]">
              How do we work?
            </h1>
            <p className="mb-8 leading-relaxed text-gray-700">
              Initially, we do a Paid Media Audit emphasizing Analytics, Landing
              pages, and campaign statistics. Following that, we provide you
              with a thorough competitive analysis. To help brands expand, we
              devise a step-by-step process based on our research into what your
              competitors are doing.
            </p>
            <h2 className="text-2xl font-bold text-[#003140] mb-6">
              Why you should choose Google Ads?
            </h2>
            <div className="grid grid-cols-3 gap-x-7 gap-y-2 mb-10">
              {[
                { num: 1, title: "Top Position In", bold: "Less Time" },
                { num: 2, title: "Targeted", bold: "Traffic" },
                { num: 3, title: "Greater", bold: "Reach" },
                { num: 4, title: "Quick", bold: "Results" },
                { num: 5, title: "Highest", bold: "ROI" },
                { num: 6, title: "Pay Only For", bold: "Results" },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex  items-center md:items-center text-center md:text-left"
                >
                  <div className="flex items-center justify-center bg-gray-200 rounded-full w-6 h-6 text-gray-700 font-semibold ">
                    {item.num}
                  </div>
                  <div className="flex flex-col ml-3">
                    <p className="text-sm text-gray-700">{item.title}</p>
                    <h3 className="text-xl font-extrabold text-[#003140] ">
                      {item.bold}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/contact">
              <button className="bg-[#003140] hover:bg-[#013849] text-white font-bold py-3 px-8 rounded-lg shadow-md transition duration-200 cursor-pointer">
                Get FREE Consultation →
              </button>
            </Link>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            <img
              className="object-cover object-center rounded"
              alt="hero"
              src="https://techempire.co/wp-content/uploads/2023/03/digital-marketing-2.png"
            />
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-20 py-16 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <span className="pb-3 font-bold text-[#003140]">
              The Tasks We Carry Out
            </span>
            <p className="mb-6 leading-relaxed text-gray-700">
              Our California SEO professionals segment our work into specific
              phases, ensuring each is thorough and efficient. Here is a brief
              glimpse for your understanding.
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-8 space-y-2 text-left">
              <li>SEO Audit</li>
              <li>Technical SEO</li>
              <li>Blogs & Guest Posts</li>
              <li>On-Page & Off-Page SEO</li>
              <li>Link Building (Paid & Unpaid Backlinks)</li>
              <li>Content Creation</li>
            </ul>
            <h2 className="text-xl font-semibold text-[#003140] mb-4">
              Why should you pick organic SEO?
            </h2>
            <ul className="list-disc list-inside text-gray-700 mb-10 space-y-2 text-left">
              <li>Bring Convertible Traffic</li>
              <li>Decreased Cost Per Acquisition</li>
              <li>
                Slow Results But Greater Reach with Long-Term Google Rankings
              </li>
              <li>Boost Website Traffic Organically</li>
              <li>Pay One Time & Get Lifetime Results</li>
              <li>Increase Sales & ROI</li>
              <li>Excellent Opportunities for 24/7 Promotions</li>
              <li>Beneficial for Long-Term Strategy</li>
            </ul>
            <Link href="/contact">
              <button className="bg-[#003140] hover:bg-[#013849] text-white font-bold py-3 px-8 rounded-lg shadow-md transition duration-200 cursor-pointer">
                Get FREE Consultation →
              </button>
            </Link>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            <img
              className="object-cover object-center rounded"
              alt="SEO illustration"
              src="https://techempire.co/wp-content/uploads/2023/03/digital-marketing-5.png"
            />
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-20 py-16 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <span className="pb-3 font-bold text-[#003140]">
              Why You Should Socialize?
            </span>
            <ul className="list-disc list-inside text-gray-700 mb-8 space-y-2 text-left">
              <li>Targeted audience</li>
              <li>Win Customer Trust</li>
              <li>Reputation Enhancement</li>
              <li>Loyal Customers</li>
              <li>Organic Strength</li>
              <li>Positive Perceptions</li>
              <li>Customer’s Feedback & Retention</li>
              <li>Greater Reach, more Leads & Sales</li>
              <li>Wide Brand Awareness</li>
              <li>2 Way direct Communication with customers</li>
              <li>Active Engagement</li>
            </ul>
            <span className="text-xl font-semibold text-[#003140] mb-4">
              What We Do?
            </span>
            <ul className="list-disc list-inside text-gray-700 mb-10 space-y-2 text-left">
              <li>Brand Awareness Boosting</li>
              <li>Social Media Community Management</li>
              <li>Lead Generation Campaigns</li>
              <li>Social Groups Targeting</li>
              <li>Profile Setup & Optimization</li>
              <li>Weekly Updates</li>
              <li>Paid Campaigns Management</li>
              <li>Increase in Followers and Fans</li>
              <li>Content and Graphics Creation</li>
              <li>Competition Analysis</li>
              <li>Video Ads Creation</li>
              <li>Social Media Planning & Strategy</li>
              <li>Trending & up-to-date hashtag research and implementation</li>
            </ul>
            <p className="text-gray-700 mb-8">
              Social media has impressive advantages that help you reach
              millions of customers worldwide. In addition, you can utilize this
              lucrative source, which makes it simple to promote your product
              and mission.
            </p>
            <Link href="/contact">
              <button className="bg-[#003140] hover:bg-[#013849] text-white font-bold py-3 px-8 rounded-lg shadow-md transition duration-200 cursor-pointer">
                Get FREE Consultation →
              </button>
            </Link>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            <img
              className="object-cover object-center rounded"
              alt="SEO illustration"
              src="https://techempire.co/wp-content/uploads/2023/03/digital-marketing-7.png"
            />
          </div>
        </div>
      </section>
      <section className="text-gray-600 body-font bg-white">
        <div className="container mx-auto px-6 lg:px-12 py-16 flex flex-col-reverse md:flex-row items-center">
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-black text-2xl md:text-3xl font-semibold mb-3">
              Why Count on Tech Empire Inc.?
            </span>
            <h1 className="text-[#003140] text-4xl md:text-5xl font-extrabold leading-tight">
              Start Today! <span className="text-black">Get Noticed!</span>
            </h1>
            <h1 className="text-black text-4xl md:text-5xl font-extrabold leading-tight">
              Be Remembered!
            </h1>
          </div>
          <div className="flex-1 md:pl-16 lg:pl-24 mb-10 md:mb-0">
            <p className="mb-6 leading-relaxed text-gray-700">
              Whether you are interested in a full-scale digital plan or
              standalone services like PPC, Tech Empire Inc. is the best digital
              marketing company in California that guarantees results.
            </p>
            <p className="mb-6 leading-relaxed text-gray-700">
              As the most seasoned digital experts, we provide individualized
              SEO and digital marketing solutions to assist our clients in
              expanding their brand’s reach and presence. We do this by focusing
              on results and putting the needs of our customers first.
              Strategies with a guaranteed return on investment and growth.
            </p>
            <p className="leading-relaxed text-gray-700">
              We produce high-quality outcomes — marketing campaigns, landing
              pages, and custom websites that deliver success. Connect Today
              with California’s Leading SEO, PPC & Digital Media Firm!
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default DigitalMarketing;
