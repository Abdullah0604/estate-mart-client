import React from "react";

const fakeSoldProperties = [
  {
    title: "Modern Luxury Villa",
    location: "Gulshan, Dhaka",
    buyerEmail: "buyer1@example.com",
    buyerName: "Sarah Ahmed",
    soldPrice: "$120,000",
  },
  {
    title: "Elegant Apartment",
    location: "Banani, Dhaka",
    buyerEmail: "buyer2@example.com",
    buyerName: "Rafi Khan",
    soldPrice: "$95,000",
  },
  {
    title: "Family Duplex",
    location: "Dhanmondi, Dhaka",
    buyerEmail: "buyer3@example.com",
    buyerName: "Faria Rahman",
    soldPrice: "$150,000",
  },
];

const SoldProperties = () => {
  return (
    <section className=" xl:px-16  py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6">
        My Sold Properties
      </h2>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-[#E8F5EC] text-[#077F46] uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">Property Title</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Buyer Name</th>
              <th className="px-6 py-4">Buyer Email</th>
              <th className="px-6 py-4">Sold Price</th>
            </tr>
          </thead>
          <tbody>
            {fakeSoldProperties.map((property, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{property.title}</td>
                <td className="px-6 py-4">{property.location}</td>
                <td className="px-6 py-4">{property.buyerName}</td>
                <td className="px-6 py-4">{property.buyerEmail}</td>
                <td className="px-6 py-4 font-semibold text-[#077F46]">
                  {property.soldPrice}
                </td>
              </tr>
            ))}
            {fakeSoldProperties.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-6 text-center text-gray-500">
                  No sold properties found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default SoldProperties;
