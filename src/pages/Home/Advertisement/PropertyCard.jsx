import { Link } from "react-router";
import {
  FaMapMarkerAlt,
  FaDollarSign,
  FaCheckCircle,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

const PropertyCard = ({
  property_image,
  location,
  priceMin,
  priceMax,
  status,
  _id,
}) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <img
      src={property_image}
      alt={location}
      className="w-full h-48 object-cover"
    />
    <div className="p-4">
      <p className="text-sm text-gray-600 mb-1 flex items-center gap-2 h-12">
        <FaMapMarkerAlt className="text-[#077F46]" /> {location}
      </p>
      <p className="text-[#077F46] font-semibold mb-1 flex items-center gap-2">
        <FaDollarSign /> ${priceMin} - ${priceMax}
      </p>
      <p
        className={`text-xs font-medium inline-flex items-center gap-1 px-2 py-1 rounded mb-3 ${
          status === "verified"
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        {status === "verified" ? (
          <>
            <FaCheckCircle /> Verified
          </>
        ) : (
          <>
            <FaClock /> Pending
          </>
        )}
      </p>
      <Link
        to={`/property-details/${_id}`}
        className="inline-flex items-center gap-2 px-4 py-2 bg-[#077F46] text-white text-sm rounded-full ml-5 hover:bg-[#066e3e] transition"
      >
        View Details <FaArrowRight size={14} />
      </Link>
    </div>
  </div>
);

export default PropertyCard;
