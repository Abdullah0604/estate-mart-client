import { FaSearch } from "react-icons/fa";
import PropertyCard from "./PropertyCard";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import Loader from "../../components/Loader/Loader";
// import { useState } from "react";

// Reusable Advertisement Card Component

const AllProperties = () => {
  // const [searchTerm, setSearchTerm] = useState("");
  // const [sortOrder, setSortOrder] = useState("asc");
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const {
    data: verifiedProperties = [],
    isPending,
    // refetch,
  } = useQuery({
    queryKey: ["all-properties"],
    enabled: !!user?.email, // Wait until email is available
    queryFn: async () => {
      const res = await axiosSecure.get("/properties/verified");
      return res.data;
    },
  });

  const handleSearch = (e) => {
    e.preventDefault();
    console.log(e.target.search.value);
  };
  if (isPending) return <Loader />;
  return (
    <section className="py-28 px-4  bg-gray-50">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Explore All Verified Properties
        </h2>
        <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
          Browse through our collection of admin-verified listings to find your
          next dream home or investment opportunity.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8"
      >
        <div className="w-full md:w-1/2 relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by location..."
            name="search"
            className="w-full text-sm pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#077F46]"
          />
        </div>
        <div>
          <select
            // value={sortOrder}
            // onChange={(e) => setSortOrder(e.target.value)}
            className="border text-sm border-gray-300 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#077F46]"
          >
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </form>

      {verifiedProperties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {verifiedProperties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      ) : (
        <div className="w-full py-12">
          <div className="mx-auto  bg-gray-100 border border-gray-300 rounded-xl p-16 text-center shadow-md">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              No Verified Properties
            </h2>
            <p className="text-gray-500">
              Please check back later or explore other categories.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default AllProperties;
