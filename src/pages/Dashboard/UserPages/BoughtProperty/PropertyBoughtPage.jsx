import React from "react";
import BoughtPropertyCard from "./BoughtPropertyCard";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
// import { useNavigate } from "react-router";
import Loader from "../../../../components/Loader/Loader";
import { useQuery } from "@tanstack/react-query";
import { TbHomeSearch } from "react-icons/tb";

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
      const res = await axiosSecure.get(`/user/offers`);
      return res.data;
    },
  });

  if (isPending) return <Loader />;
  return (
    <section className="max-w-7xl mx-auto  py-10">
      <h2 className="text-3xl font-bold text-[#077F46] text-center mb-6">
        My Bought Properties
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {offeredProperties.length > 0 ? (
          offeredProperties.map((property) => (
            <BoughtPropertyCard key={property._id} property={property} />
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center text-center border rounded-xl p-10 bg-gray-50 shadow-inner">
            <TbHomeSearch className="text-5xl text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">
              No Offers Found
            </h2>
            <p className="text-gray-500 max-w-md">
              You haven’t made any property offers yet. Once you do, they’ll
              appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PropertyBoughtPage;
