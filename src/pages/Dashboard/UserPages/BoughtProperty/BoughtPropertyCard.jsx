import React from "react";
import {
  FaMapMarkerAlt,
  FaUserTie,
  FaMoneyBillWave,
  FaCheckCircle,
} from "react-icons/fa";
import { Link } from "react-router";

const BoughtPropertyCard = ({ property, onPay }) => {
  const {
    _id,
    property_image,
    title,
    propertyLocation,
    agentName,
    offerAmount,
    status,
    transactionId,
  } = property;

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col">
      <img
        src={property_image}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex-1 flex flex-col justify-between gap-2">
        <h3 className="text-lg font-bold text-[#077F46]">{title}</h3>
        <p className="text-gray-600 flex items-center gap-1 text-sm">
          <FaMapMarkerAlt /> {propertyLocation}
        </p>
        <p className="text-gray-600 flex items-center gap-1 text-sm">
          <FaUserTie /> Agent: {agentName}
        </p>
        <p className="text-gray-700 text-sm">
          Offered:{" "}
          <span className="font-semibold text-[#077F46]">${offerAmount}</span>
        </p>

        <div className="mt-2">
          {status === "pending" && (
            <span className="text-yellow-600 text-sm font-semibold">
              Status: Pending
            </span>
          )}
          {status === "accepted" && (
            <span className=" text-green-700  text-sm font-semibold">
              Status: accepted
            </span>
          )}
          {status === "rejected" && (
            <span className="text-red-600 text-sm font-semibold">
              Status: rejected
            </span>
          )}

          {status === "accepted" && (
            <Link to={`/user-dashboard/payment/${_id}`}>
              <button
                onClick={() => onPay(_id)}
                className="w-full mt-2 bg-[#077F46] hover:bg-[#066e3e] text-white py-2 rounded-md flex justify-center items-center gap-2"
              >
                <FaMoneyBillWave />
                Pay Now
              </button>
            </Link>
          )}

          {status === "bought" && (
            <div className="text-green-600 text-sm font-semibold flex flex-col gap-1">
              <div className="flex items-center gap-1">
                <FaCheckCircle /> Status: {status}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-gray-700 font-semibold">Txn ID:</span>
                <span className="font-mono bg-green-100 px-2 py-0.5 rounded text-green-800 break-all">
                  {transactionId}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BoughtPropertyCard;
