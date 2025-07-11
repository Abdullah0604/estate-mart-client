import React from "react";
import {
  FaHome,
  FaUsers,
  FaClock,
  FaAward,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaHeadset,
  FaChartLine,
} from "react-icons/fa";
import StatCard from "./StatCard";
import ListItem from "./ListItem";
const listData = [
  {
    icon: <FaMapMarkerAlt className="text-white  mt-1" size={20} />,
    title: "Local Market Expertise",
    description:
      "Deep knowledge of neighborhoods, pricing trends, and market conditions in your area.",
  },
  {
    icon: <FaCheckCircle className="text-white  mt-1" size={20} />,
    title: "Verified Listings Only",
    description:
      "Every property is thoroughly vetted and verified before listing to ensure accuracy and quality.",
  },
  {
    icon: <FaHeadset className="text-white  mt-1" size={20} />,
    title: "24/7 Client Support",
    description:
      "Our dedicated support team is available around the clock to assist with your real estate needs.",
  },
  {
    icon: <FaChartLine className="text-white  mt-1" size={20} />,
    title: "Proven Track Record",
    description:
      "Consistently delivering results with over 2,500 successful transactions and 98% client satisfaction.",
  },
];
const statData = [
  {
    icon: <FaHome className="text-green-700 mx-auto mb-2" size={28} />,
    value: "2500+",
    title: "Homes Sold",
    description:
      "Successfully closed transactions across all property types and price ranges.",
  },
  {
    icon: <FaUsers className="text-green-700 mx-auto mb-2" size={28} />,
    value: "98%",
    title: "Client Satisfaction",
    description:
      "Exceptional service quality rated by our satisfied homeowners and investors.",
  },
  {
    icon: <FaClock className="text-green-700 mx-auto mb-2" size={28} />,
    value: "20+",
    title: "Years Experience",
    description:
      "Two decades of expertise navigating changing market conditions successfully.",
  },
  {
    icon: <FaAward className="text-green-700 mx-auto mb-2" size={28} />,
    value: "45+",
    title: "Industry Awards",
    description:
      "Recognition for excellence in real estate service and client satisfaction.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="max-w-[1480px] mx-auto py-16 px-4 ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Content */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Why Choose EstateMart?
          </h2>
          <p className="text-gray-500 mb-8 text-sm">
            With over two decades of experience in the real estate market, we've
            built our reputation on trust, expertise, and exceptional results.
            Our dedicated team of local experts understands the nuances of every
            neighborhood and market trend.
          </p>

          <ul className="space-y-6">
            {listData.map((list) => (
              <ListItem
                icon={list.icon}
                title={list.title}
                description={list.description}
              />
            ))}
          </ul>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="bg-[#077F46] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#066e3e] transition">
              Learn More About Us
            </button>
            <button className="border border-[#077F46] text-gray-800 px-6 py-2 rounded-lg font-medium hover:bg-[#077F46]/10 transition">
              Contact Our Team
            </button>
          </div>
        </div>

        {/* Right Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {statData.map((stat) => (
            <StatCard
              icon={stat.icon}
              value={stat.value}
              title={stat.title}
              description={stat.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
