import { Link } from "react-router";
import {
  FaClock,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

const PropertyCard = ({ property }) => {
  const {
    title,
    location,
    priceMin,
    priceMax,
    agentName,
    _id,
    status,
    property_image,
    agent_image,
  } = property;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover: duration-300">
      <img
        src={property_image}
        alt={title}
        className="w-full h-48 object-cover hover:scale-105 duration-300"
      />
      <div className="p-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[#077F46] text-lg font-bold mb-1 flex items-center ">
            ৳{priceMin} - {priceMax}
          </h3>
          <p
            className={`text-xs font-medium inline-flex items-center gap-1 px-2 py-1 rounded-full mb-3 ${
              status === "verified"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {status === "verified" ? <FaCheckCircle /> : <FaClock />} {status}
          </p>
        </div>
        <h3 className=" font-semibold text-gray-800 mb-1">{title}</h3>
        <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
          <FaMapMarkerAlt className="text-[#077F46]" /> {location}
        </p>

        <p className="text-sm text-gray-600  flex items-center gap-2 border border-gray-200 rounded-lg py-6 px-2 my-3">
          <img
            src={agent_image}
            alt={agentName}
            className="w-8 h-8 rounded-full object-cover"
          />{" "}
          {agentName}
        </p>

        <Link
          to={`/property-details/${_id}`}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#077F46] text-white text-sm rounded-full hover:bg-[#066e3e] transition"
        >
          View Details <FaArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
