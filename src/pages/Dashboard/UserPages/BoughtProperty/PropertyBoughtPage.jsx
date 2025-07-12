import React from "react";
import BoughtPropertyCard from "./BoughtPropertyCard";

const PropertyBoughtPage = () => {
  const properties = [
    {
      id: "p1",
      image: "https://i.ibb.co/3S9pD7k/home1.jpg",
      title: "Modern Family Villa",
      location: "Banani, Dhaka",
      agentName: "Sarah Jahan",
      offeredAmount: "1500000",
      status: "pending",
    },
    {
      id: "p2",
      image: "https://i.ibb.co/3BLr7YX/home2.jpg",
      title: "Luxury Apartment",
      location: "Gulshan, Dhaka",
      agentName: "Ayan Chowdhury",
      offeredAmount: "1800000",
      status: "accepted",
    },
    {
      id: "p3",
      image: "https://i.ibb.co/3BLr7YX/home3.jpg",
      title: "Suburban House",
      location: "Uttara, Dhaka",
      agentName: "Rizwan Ali",
      offeredAmount: "1200000",
      status: "bought",
      transactionId: "txn_458732938",
    },
  ];

  const handlePay = (id) => {
    console.log("Redirect to stripe payment page for property id:", id);
    // navigate(`/payment/${id}`) or open modal
  };

  return (
    <section className="max-w-7xl mx-auto  py-10">
      <h2 className="text-3xl font-bold text-[#077F46] text-center mb-6">
        My Bought Properties
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {properties.map((property) => (
          <BoughtPropertyCard
            key={property.id}
            property={property}
            onPay={handlePay}
          />
        ))}
      </div>
    </section>
  );
};

export default PropertyBoughtPage;
