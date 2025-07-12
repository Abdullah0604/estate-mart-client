import AddedPropertyCard from "./AddedPropertyCard";

const fakeAddedProperties = [
  {
    image: "https://via.placeholder.com/400x300",
    title: "Modern Apartment",
    location: "Gulshan, Dhaka",
    agentName: "John Doe",
    agentImage: "https://i.pravatar.cc/100?img=11",
    status: "pending", // 'verified' | 'rejected'
    priceRange: "$100k - $150k",
    minPrice: 100000,
    maxPrice: 150000,
  },
  {
    image: "https://via.placeholder.com/400x300",
    title: "Modern Apartment",
    location: "Gulshan, Dhaka",
    agentName: "John Doe",
    agentImage: "https://i.pravatar.cc/100?img=11",
    status: "pending", // 'verified' | 'rejected'
    priceRange: "$100k - $150k",
    minPrice: 100000,
    maxPrice: 150000,
  },
  {
    image: "https://via.placeholder.com/400x300",
    title: "Modern Apartment",
    location: "Gulshan, Dhaka",
    agentName: "John Doe",
    agentImage: "https://i.pravatar.cc/100?img=11",
    status: "pending", // 'verified' | 'rejected'
    priceRange: "$100k - $150k",
    minPrice: 100000,
    maxPrice: 150000,
  },
  {
    image: "https://via.placeholder.com/400x300",
    title: "Modern Apartment",
    location: "Gulshan, Dhaka",
    agentName: "John Doe",
    agentImage: "https://i.pravatar.cc/100?img=11",
    status: "pending", // 'verified' | 'rejected'
    priceRange: "$100k - $150k",
    minPrice: 100000,
    maxPrice: 150000,
  },
  {
    image: "https://via.placeholder.com/400x300",
    title: "Modern Apartment",
    location: "Gulshan, Dhaka",
    agentName: "John Doe",
    agentImage: "https://i.pravatar.cc/100?img=11",
    status: "pending", // 'verified' | 'rejected'
    priceRange: "$100k - $150k",
    minPrice: 100000,
    maxPrice: 150000,
  },
  // add more fake objects
];

const MyAddedProperties = () => {
  const handleUpdate = () => {
    console.log("Update clicked");
  };

  const handleDelete = () => {
    console.log("Delete clicked");
  };

  return (
    <section className=" md:px-8 lg:px-12 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6">
        My Added Properties
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {fakeAddedProperties.map((property, idx) => (
          <AddedPropertyCard
            key={idx}
            property={property}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
};

export default MyAddedProperties;
