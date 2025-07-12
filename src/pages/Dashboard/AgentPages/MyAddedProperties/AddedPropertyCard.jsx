import { FaMapMarkerAlt } from "react-icons/fa";
import image from "../../../../assets/house/property-15.jpg";

const AddedPropertyCard = ({ property, onUpdate, onDelete }) => {
  const {
    title,
    location,
    agentName,
    agentImage,
    status,
    priceRange,
    minPrice,
    maxPrice,
  } = property;

  return (
    <div className="bg-white rounded-lg shadow p-4 space-y-3">
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded-md"
      />

      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="flex items-center text-sm text-gray-600 gap-2">
        <FaMapMarkerAlt /> {location}
      </p>

      <div className="flex items-center gap-3">
        <img
          src={agentImage}
          alt={agentName}
          className="w-10 h-10 rounded-full"
        />
        <span className="text-sm font-medium text-gray-700">{agentName}</span>
      </div>

      <div>
        <span
          className={`text-xs font-semibold inline-block px-2 py-1 rounded ${
            status === "verified"
              ? "bg-green-100 text-green-700"
              : status === "rejected"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="text-sm text-gray-700">
        <p>Price Range: {priceRange}</p>
        <p>Min Price: ${minPrice}</p>
        <p>Max Price: ${maxPrice}</p>
      </div>

      <div className="flex justify-between items-center mt-3 gap-2">
        {status !== "rejected" && (
          <button
            onClick={onUpdate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded text-sm"
          >
            Update
          </button>
        )}
        <button
          onClick={onDelete}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default AddedPropertyCard;
