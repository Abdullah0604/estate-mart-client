import React from "react";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loader from "../../../../components/Loader/Loader";
import { useQuery } from "@tanstack/react-query";

const SoldProperties = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: soldProperties = [], isPending } = useQuery({
    queryKey: ["sold-properties", user.email],
    enabled: !!user.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/agent/sold-properties?email=${user.email}`
      );
      return res.data;
    },
  });

  if (isPending) return <Loader />;

  // ✅ Calculate total sold amount
  const totalSoldAmount = soldProperties.reduce(
    (sum, item) => sum + (item.offerAmount || 0),
    0
  );

  return (
    <section className="xl:px-16 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6">
        My Sold Properties
      </h2>

      {/* ✅ Total Sold Amount Summary */}
      <div className="mb-6 bg-[#E8F5EC] border-l-4 border-[#077F46] text-[#077F46] px-6 py-10 rounded shadow-sm">
        <p className="text-xl font-semibold">
          Total Sold Amount:{" "}
          <span className="text-[#055B33]">
            ${totalSoldAmount.toLocaleString()}
          </span>
        </p>
      </div>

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
            {soldProperties.map((property) => (
              <tr
                key={property._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{property.title}</td>
                <td className="px-6 py-4">{property.propertyLocation}</td>
                <td className="px-6 py-4">{property.buyerName}</td>
                <td className="px-6 py-4">{property.buyerEmail}</td>
                <td className="px-6 py-4 font-semibold text-[#077F46]">
                  ${property.offerAmount}
                </td>
              </tr>
            ))}
            {soldProperties.length === 0 && (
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
