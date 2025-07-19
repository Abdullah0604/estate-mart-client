import { useQuery } from "@tanstack/react-query";

import useAxiosSecure from "../../../hooks/useAxiosSecure";
import ReviewCard from "./ReviewCard";
import Loader from "../../../components/Loader/Loader";

// Sample review data

const LatestReviews = () => {
  const axiosSecure = useAxiosSecure();

  const { data: latestReviews = [], isPending } = useQuery({
    queryKey: ["latest-review"],

    queryFn: async () => {
      const res = await axiosSecure.get(`/latest-review`);
      return res.data;
    },
  });

  if (isPending) return <Loader />;
  return (
    <section className="py-16 px-4 md:px-12 lg:px-24">
      <h2 className="text-3xl md:text-4xl font-bold text-[#077F46] mb-4 text-center">
        What Our Clients Say
      </h2>
      <p className="text-center max-w-xl mx-auto text-gray-600 mb-10 text-base">
        Hear from our most recent buyers who found their dream homes and
        investment opportunities.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {latestReviews.map((review) => (
          <ReviewCard key={review._id} {...review} />
        ))}
      </div>
    </section>
  );
};
export default LatestReviews;
