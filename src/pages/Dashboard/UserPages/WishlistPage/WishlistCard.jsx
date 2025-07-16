import React from "react";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const WishlistCard = ({ property, onRemove, onOffer }) => {
  const {
    _id,
    title,
    property_image,
    location,
    priceMin,
    priceMax,
    status,
    agentName,
    agent_image,
  } = property;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row gap-6">
      <img
        src={property_image}
        alt={title}
        className="w-full sm:w-48 h-36 object-cover rounded-md"
      />

      <div className="flex-1 space-y-1">
        <h3 className="text-xl font-bold text-[#077F46]">{title}</h3>
        <p className="text-gray-700 text-sm">{location}</p>

        <div className="flex items-center gap-2 mt-1">
          <img
            src={agent_image}
            alt={agentName}
            className="w-6 h-6 rounded-full object-cover"
          />
          <span className="text-sm text-gray-600">{agentName}</span>
        </div>

        <p className="text-sm text-gray-600">
          Price: {priceMin} - {priceMax} (BDT)
        </p>

        <p
          className={`inline-flex items-center gap-1 text-sm font-medium 
             text-green-600 
          `}
        >
          <FaCheckCircle />
          {status}
        </p>
      </div>

      <div className="flex flex-col justify-between gap-2 sm:items-end">
        <button
          onClick={onOffer}
          className="bg-[#077F46] text-white px-4 py-1 rounded hover:bg-[#066e3e] duration-300"
        >
          Make Offer
        </button>
        <button
          onClick={onRemove}
          className="bg-red-600  text-white px-7 py-1 rounded hover:bg-red-700 duration-300"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default WishlistCard;
