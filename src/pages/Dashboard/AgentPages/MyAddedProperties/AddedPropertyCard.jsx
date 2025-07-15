import { FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router";

const AddedPropertyCard = ({ property, handleDelete }) => {
  const {
    _id,
    title,
    location,
    priceMin,
    priceMax,
    agentName,
    agent_image,
    property_image,
    status,
  } = property;

  return (
    <div className="bg-white rounded-lg shadow p-4 space-y-3">
      <div className="min-h-56">
        <img
          src={property_image}
          alt={title}
          className="w-full h-40 object-cover rounded-md"
        />

        <h3 className="text-lg font-semibold text-gray-800 mt-3">{title}</h3>
      </div>

      <p className="flex items-center text-sm text-gray-600 gap-2">
        <FaMapMarkerAlt /> {location}
      </p>

      <div className="flex items-center gap-3">
        <img
          src={agent_image}
          alt={agentName}
          className="w-10 h-10 rounded-full object-cover"
        />
        <span className="text-sm font-medium text-gray-700">{agentName}</span>
      </div>

      <div></div>

      <div className="text-sm text-gray-700">
        <p>Min Price: ৳{priceMin}</p>
        <p>Max Price: ৳{priceMax}</p>
      </div>

      <div className="flex justify-between items-center mt-3 gap-2">
        <span
          className={`text-xs font-semibold inline-block px-4 py-1 rounded-full  ${
            status === "verified"
              ? "bg-green-100 text-green-700"
              : status === "rejected"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {status}
        </span>
        {status !== "rejected" && (
          <Link to={`/agent-dashboard/update-property/${_id}`}>
            <button className="bg-[#077F46] text-white px-2 text-sm py-1 rounded hover:bg-[#066e3e] transition">
              Update
            </button>
          </Link>
        )}

        <button
          onClick={() => handleDelete(_id)}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default AddedPropertyCard;
