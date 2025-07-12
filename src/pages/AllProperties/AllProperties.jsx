import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import PropertyCard from "./PropertyCard";

// Reusable Advertisement Card Component

const AllProperties = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const properties = [
    {
      id: 1,
      title: "Luxury Villa in Gulshan",
      image: "https://i.ibb.co/GvJxZbd/house1.jpg",
      location: "Gulshan, Dhaka",
      agentName: "Sadia Ahmed",
      agentImage: "https://i.pravatar.cc/150?img=23",
      price: 450000,
      status: "verified",
    },
    {
      id: 2,
      title: "Modern Apartment in Dhanmondi",
      image: "https://i.ibb.co/Ytc0BtZ/house2.jpg",
      location: "Dhanmondi, Dhaka",
      agentName: "Tanvir Hossain",
      agentImage: "https://i.pravatar.cc/150?img=34",
      price: 300000,
      status: "verified",
    },
    {
      id: 3,
      title: "Commercial Plot in Banani",
      image: "https://i.ibb.co/pdjLdJx/house3.jpg",
      location: "Banani, Dhaka",
      agentName: "Jannat Ara",
      agentImage: "https://i.pravatar.cc/150?img=25",
      price: 600000,
      status: "verified",
    },
    {
      id: 4,
      title: "Cottage in Sylhet",
      image: "https://i.ibb.co/58XzHhL/house4.jpg",
      location: "Sylhet",
      agentName: "Sabbir Khan",
      agentImage: "https://i.pravatar.cc/150?img=20",
      price: 200000,
      status: "verified",
    },
  ];

  const filtered = properties
    .filter((property) =>
      property.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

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

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <div className="w-full md:w-1/2 relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#077F46]"
          />
        </div>
        <div>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#077F46]"
          >
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </section>
  );
};

export default AllProperties;
