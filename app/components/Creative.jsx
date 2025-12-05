"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function CountUp({ end = 0, duration = 2, className = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const startedRef = useRef(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            startAnimation();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    return () => {
      if (ref.current) observer.disconnect();
    };
  }, []);
  const startAnimation = () => {
    let start = 0;
    const endValue = end;
    const totalMilSecDur = duration * 1000;
    const incrementTime = 30;
    const step = Math.ceil(endValue / (totalMilSecDur / incrementTime));
    const timer = setInterval(() => {
      start += step;
      if (start > endValue) start = endValue;
      setValue(start);
      if (start === endValue) clearInterval(timer);
    }, incrementTime);
  };
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
const Creative = () => {
  const [showMore, setShowMore] = useState(false);
  const text = `Tech Empire Inc. is the best software development company amongst
  the software companies in California that offers services related
  to Website development, mobile app development, logo design and
  digital marketing. We believe in producing a well-designed
  website based on your vision. We make sure you can build customers
  and generate high revenue as our vigilant team gives their best to
  make your brand unique and appealing.`;
  const extraText = `Like the other software companies in San Diego, our company also offers highly feasible solutions in software development San Diego along with software consulting, software maintenance, support, testing, quality assurance and software project management. We have a highly competitive team of developers, designers and engineers who work hard to provide solutions that are in alignment with the vision of our clients. We make use of advanced technologies and methodologies and our skilled experts conduct thorough research to analyze the latest trends in software design. California Software Development Company takes care of the customer’s demands by delivering the best at an affordable rate.`;

  return (
    <div>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-10 py-24 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-bold text-[#003140]">
              A creative powerhouse for your digital needs.
            </h1>
            <p className="mb-2 leading-relaxed">
              {text}
              {showMore && <span>{extraText}</span>}
            </p>
            <div className="flex justify-center ">
              <button
                onClick={() => setShowMore(!showMore)}
                className="inline-flex text-white bg-[#003140] border-0 py-3 px-5 focus:outline-none hover:bg-[#004053] rounded text-[1rem] cursor-pointer"
              >
                {showMore ? "Show Less" : "Read More"}
              </button>
            </div>
            <h1 className="w-[75%] text-[1.3rem] font-bold mt-10 text-[#003140]">
              EXPANDING EMOTIONAL COMPONENTS TO ENRICH DIGITAL EXPERIENCE
            </h1>
            <div className="flex flex-col md:flex-row justify-center items-center mt-8 gap-10 md:gap-20 pb-10 text-center">
              <div className="flex flex-col">
                <CountUp
                  end={686}
                  duration={2}
                  className="text-center text-[4rem] font-bold text-[#003140]"
                />
                <span className="text-black font-bold">Projects Delivered</span>
              </div>
              <div className="hidden md:block h-[150px] w-[4px] bg-[#003140]"></div>
              <div className="flex flex-col">
                <CountUp
                  end={50}
                  duration={2}
                  className="text-center text-[4rem] font-bold text-[#003140]"
                />
                <span className="text-black text-[1.1rem] font-bold ">
                  In Progress
                </span>
              </div>
            </div>
            <Link href="/contact">
              <button className="relative cursor-pointer py-4 px-8 text-center font-barlow inline-flex justify-center text-base uppercase text-white rounded-lg border-solid transition-transform duration-300 ease-in-out group outline-offset-4 focus:outline focus:outline-2 focus:outline-white focus:outline-offset-4 overflow-hidden">
                <span className="relative z-20 text-black ">LET'S TALK</span>
                <span className="absolute left-[-75%] top-0 h-full w-[50%] bg-white/20 rotate-12 z-10 blur-lg group-hover:left-[125%] transition-all duration-1000 ease-in-out"></span>
                <span className="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#003140] absolute h-[20%] rounded-tl-lg border-l-2 border-t-2 top-0 left-0"></span>
                <span className="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#003140] absolute group-hover:h-[90%] h-[60%] rounded-tr-lg border-r-2 border-t-2 top-0 right-0"></span>
                <span className="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#003140] absolute h-[60%] group-hover:h-[90%] rounded-bl-lg border-l-2 border-b-2 left-0 bottom-0"></span>
                <span className="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#003140] absolute h-[20%] rounded-br-lg border-r-2 border-b-2 right-0 bottom-0"></span>
              </button>
            </Link>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 hover:scale-105 transition-transform duration-300 cursor-pointer">
            <img
              className="object-cover object-center rounded"
              alt="hero"
              src="https://techempire.co/wp-content/uploads/2023/03/roi-image-2.png"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Creative;
