import React from "react";
import BoughtPropertyCard from "./BoughtPropertyCard";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
// import { useNavigate } from "react-router";
import Loader from "../../../../components/Loader/Loader";
import { useQuery } from "@tanstack/react-query";

const PropertyBoughtPage = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  // const navigate = useNavigate();

  const {
    data: offeredProperties = [],
    isPending,
    // refetch,
  } = useQuery({
    queryKey: ["offered-properties", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/user/offers?email=${user?.email}`);
      return res.data;
    },
  });

  const handlePay = (id) => {
    console.log("Redirect to stripe payment page for property id:", id);
    // navigate(`/payment/${id}`) or open modal
  };
  if (isPending) return <Loader />;
  return (
    <section className="max-w-7xl mx-auto  py-10">
      <h2 className="text-3xl font-bold text-[#077F46] text-center mb-6">
        My Bought Properties
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {offeredProperties.length
          ? offeredProperties.map((property) => (
              <BoughtPropertyCard
                key={property._id}
                property={property}
                onPay={handlePay}
              />
            ))
          : ""}
      </div>
    </section>
  );
};

export default PropertyBoughtPage;
