import React, { useState } from "react";

const initialProperties = [
  {
    id: "1",
    title: "Modern Villa in Gulshan",
    location: "Gulshan, Dhaka",
    agentName: "Faisal Ahmed",
    agentEmail: "faisal@example.com",
    priceRange: "$150,000 - $180,000",
    status: "pending",
  },
  {
    id: "2",
    title: "Luxury Apartment in Banani",
    location: "Banani, Dhaka",
    agentName: "Rima Sultana",
    agentEmail: "rima@example.com",
    priceRange: "$120,000 - $140,000",
    status: "pending",
  },
];

const ManageProperties = () => {
  const [properties, setProperties] = useState(initialProperties);

  const handleVerify = (id) => {
    const updated = properties.map((p) =>
      p.id === id ? { ...p, status: "verified" } : p
    );
    setProperties(updated);
  };

  const handleReject = (id) => {
    const updated = properties.map((p) =>
      p.id === id ? { ...p, status: "rejected" } : p
    );
    setProperties(updated);
  };

  return (
    <section className="  xl:px-12 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6 text-center">
        Manage Properties
      </h2>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-[#E8F5EC] text-[#077F46] uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Agent Name</th>
              <th className="px-6 py-4">Agent Email</th>
              <th className="px-6 py-4">Price Range</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((property) => (
              <tr
                key={property.id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{property.title}</td>
                <td className="px-6 py-4">{property.location}</td>
                <td className="px-6 py-4">{property.agentName}</td>
                <td className="px-6 py-4">{property.agentEmail}</td>
                <td className="px-6 py-4">{property.priceRange}</td>
                <td className="px-6 py-4">
                  {property.status === "pending" ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleVerify(property.id)}
                        className="bg-[#077F46] text-white px-3 py-1 rounded hover:bg-[#066e3e] transition"
                      >
                        Verify
                      </button>
                      <button
                        onClick={() => handleReject(property.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
                        property.status === "verified"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {property.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {properties.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  No property data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ManageProperties;
