import React from "react";
import WishlistCard from "./WishlistCard";

const WishlistPage = () => {
  const fakeWishlist = [
    {
      id: 1,
      image: "https://i.ibb.co/3S9pD7k/home1.jpg",
      title: "Luxury Villa in Gulshan",
      location: "Gulshan, Dhaka",
      agentName: "John Doe",
      agentImage: "https://i.ibb.co/ZK5cMzT/user.png",
      price: "15,00,000",
      status: "verified",
    },
    {
      id: 2,
      image: "https://i.ibb.co/3BLr7YX/home2.jpg",
      title: "Modern Apartment",
      location: "Banani, Dhaka",
      agentName: "Sarah Ali",
      agentImage: "https://i.ibb.co/ZK5cMzT/user.png",
      price: "10,00,000",
      status: "pending",
    },
  ];

  const handleRemove = (id) => {
    console.log("Remove property with id:", id);
    // remove logic here
  };

  const handleOffer = (id) => {
    console.log("Make offer for property with id:", id);
    // offer logic here
  };

  return (
    <div className="max-w-6xl mx-auto py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-6 text-center">
        Your Wishlist
      </h2>

      <div className="space-y-6 ">
        {fakeWishlist.map((item) => (
          <WishlistCard
            key={item.id}
            property={item}
            onRemove={() => handleRemove(item.id)}
            onOffer={() => handleOffer(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
