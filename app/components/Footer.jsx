import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import Link from "next/link";
const Footer = () => {
  return (
    <footer className="relative">
      {/* Background image with overlay */}
      <div
        className="relative bg-cover bg-top bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=1080&q=80&w=1920')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#003140]/80"></div>

        {/* Main content */}
        <div className="relative container mx-auto px-6 sm:px-10 py-16 md:py-20 flex flex-col md:flex-row justify-between items-center md:items-start text-white gap-10">
          {/* Left Section */}
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-xl font-light mb-3">Have Questions?</h3>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Get in touch with
              <br />
              our experts
            </h2>
          </div>

          {/* Right Section */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-10 text-center md:text-right">
            <div>
              <h4 className="font-semibold text-lg">Phone.</h4>
              <p className="text-gray-200 text-base sm:text-lg">
                (858) 321-3321
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg">Email.</h4>
              <p className="text-gray-200 text-base sm:text-lg">
                hello@techempire.co
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg">Social Links.</h4>
              <div className="flex justify-center md:justify-end gap-4 mt-2">
                <Link
                  href="https://www.facebook.com/techempireusa"
                  className="w-10 h-10 bg-white text-[#003140] rounded-full flex items-center justify-center hover:bg-[#003140] hover:text-white transition-all"
                >
                  <FaFacebookF size={18} />
                </Link>
                <Link
                  href="https://www.instagram.com/techempireusa/#"
                  className="w-10 h-10 bg-white text-[#003140] rounded-full flex items-center justify-center hover:bg-[#003140] hover:text-white transition-all"
                >
                  <FaInstagram size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#003140] text-white py-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-5 gap-3">
          <p className="text-sm text-center md:text-left">
            © 2023, Tech Empire Inc. | All Rights Reserved
          </p>

          <div className="flex gap-6 text-sm font-medium">
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Terms and Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
