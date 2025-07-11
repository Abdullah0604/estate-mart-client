import React from "react";
import aboutImg from "../../../assets/house/property-13.jpg"; // Replace with your actual image path
import {
  FaBuilding,
  FaUserTie,
  FaPhoneAlt,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

const AboutSection = () => {
  return (
    <section className=" py-16 px-4 md:px-12 lg:px-24">
      <div className="max-w-[1480px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16  ">
        {/* Left Side - Image with Experience Stat */}
        <div className=" relative w-full max-w-xl mx-auto h-full">
          <img
            src={aboutImg}
            alt="Company"
            className="w-full h-auto rounded-xl shadow-lg"
          />

          <div className="absolute top-4 left-4 bg-[#077F46] text-white px-6 py-8 rounded-xl shadow-md">
            <p className="text-3xl font-bold">15+</p>
            <p>Years of Experience</p>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className=" w-full space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-2 text-sm bg-[#077F46]/10 text-[#077F46] rounded-full w-fit">
            <FaBuilding className="text-lg" />
            <span className="text-sm font-medium">About Our Company</span>
          </div>

          {/* Title */}
          <h2 className="text-4xl font-bold text-gray-800 leading-tight">
            Experienced. Trusted. Connected.
          </h2>

          {/* Description */}
          <p className="text-gray-500 text-sm xl:text-md ">
            With over 15 years of unwavering dedication, EstateMart has been at
            the forefront of the real estate industry, connecting thousands of
            happy families with their perfect homes. Our deep understanding of
            local markets, combined with a nationwide presence, allows us to
            offer personalized service, trusted advice, and a seamless buying or
            selling experience. Whether you're a first-time buyer or a seasoned
            investor, EstateMart is your reliable partner every step of the way.
          </p>

          {/* Stats Row */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="text-[#077F46] bg-[#077F46]/10 p-3 rounded-md mt-1">
                <FaUserTie size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800">
                  500+ Agents
                </h4>
                <p className="text-sm text-gray-500">
                  Professional and verified experts
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-[#077F46] rounded-md bg-[#077F46]/10 p-3 mt-1">
                <FaCheckCircle size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800">
                  98% Success Rate
                </h4>
                <p className="text-sm text-gray-500">
                  Customer satisfaction guaranteed
                </p>
              </div>
            </div>
          </div>

          {/* Button + Phone */}
          <div className="flex flex-col sm:flex-row sm:items-center  gap-4 pt-4">
            <button className="flex items-center gap-2 bg-[#077F46] text-white px-6 py-3 w-fit lg:text-sm rounded-lg font-medium hover:bg-[#066e3e] transition">
              Our Story <FaArrowRight />
            </button>

            <div className="flex items-center gap-3  rounded-lg px-4 py-2">
              <span className="p-3 border-2 border-[#077F46]/20 rounded-full">
                <FaPhoneAlt size={20} className="text-[#077F46] " />
              </span>

              <div>
                {" "}
                <span className="text-sm block text-gray-600">
                  Call us today
                </span>{" "}
                <span className="text-gray-800 font-medium">
                  +880 1234 567890
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
