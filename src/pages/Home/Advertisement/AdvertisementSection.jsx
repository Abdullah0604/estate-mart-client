import { useQuery } from "@tanstack/react-query";

import useAxiosSecure from "../../../hooks/useAxiosSecure";
import PropertyCard from "./PropertyCard";
import Loader from "../../../components/Loader/Loader";

const AdvertisementSection = () => {
  const axiosSecure = useAxiosSecure();

  const { data: advertisement = [], isPending } = useQuery({
    queryKey: ["advertisement"],

    queryFn: async () => {
      const res = await axiosSecure.get(`/advertisement`);
      return res.data;
    },
  });

  if (isPending) return <Loader />;
  return (
    <section className=" py-16 px-4 md:px-12 lg:px-24">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">
          Advertisement Properties
        </h2>
        <p className="text-center max-w-2xl mx-auto text-gray-600 mb-10 text-lg">
          Browse our verified listings to find top-quality properties in prime
          locations — all handpicked for value and trust.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {advertisement.map((ad) => (
          <PropertyCard key={ad._id} {...ad} />
        ))}
      </div>
    </section>
  );
};

export default AdvertisementSection;
