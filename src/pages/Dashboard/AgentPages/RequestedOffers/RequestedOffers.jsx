import React, { useState } from "react";

const initialOffers = [
  {
    id: "1",
    propertyTitle: "Modern Villa",
    location: "Gulshan, Dhaka",
    buyerName: "Sarah Ahmed",
    buyerEmail: "sarah@example.com",
    offeredPrice: "$120,000",
    status: "pending",
    propertyId: "p1",
  },
  {
    id: "2",
    propertyTitle: "Modern Villa",
    location: "Gulshan, Dhaka",
    buyerName: "Rafi Khan",
    buyerEmail: "rafi@example.com",
    offeredPrice: "$125,000",
    status: "pending",
    propertyId: "p1",
  },
  {
    id: "3",
    propertyTitle: "City Apartment",
    location: "Banani, Dhaka",
    buyerName: "Faria Rahman",
    buyerEmail: "faria@example.com",
    offeredPrice: "$95,000",
    status: "pending",
    propertyId: "p2",
  },
];

const RequestedOffers = () => {
  const [offers, setOffers] = useState(initialOffers);

  const handleAccept = (offerId, propertyId) => {
    const updatedOffers = offers.map((offer) => {
      if (offer.propertyId === propertyId) {
        if (offer.id === offerId) {
          return { ...offer, status: "accepted" };
        } else {
          return { ...offer, status: "rejected" };
        }
      }
      return offer;
    });
    setOffers(updatedOffers);
  };

  const handleReject = (offerId) => {
    const updatedOffers = offers.map((offer) =>
      offer.id === offerId ? { ...offer, status: "rejected" } : offer
    );
    setOffers(updatedOffers);
  };

  return (
    <section className=" md:px-8 lg:px-12 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6">
        Requested/Offered Properties
      </h2>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-[#E8F5EC] text-[#077F46] uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Property Title</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Buyer Name</th>
              <th className="px-6 py-4">Buyer Email</th>
              <th className="px-6 py-4">Offered Price</th>
              <th className="px-6 py-4">Status / Actions</th>
            </tr>
          </thead>
          <tbody>
            {offers.map((offer) => (
              <tr
                key={offer.id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{offer.propertyTitle}</td>
                <td className="px-6 py-4">{offer.location}</td>
                <td className="px-6 py-4">{offer.buyerName}</td>
                <td className="px-6 py-4">{offer.buyerEmail}</td>
                <td className="px-6 py-4 font-semibold text-[#077F46]">
                  {offer.offeredPrice}
                </td>
                <td className="px-6 py-4">
                  {offer.status === "pending" ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAccept(offer.id, offer.propertyId)}
                        className="bg-[#077F46] text-white px-3 py-1 rounded hover:bg-[#066e3e] transition"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleReject(offer.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
                        offer.status === "accepted"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {offer.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {offers.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  No offer data found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RequestedOffers;
