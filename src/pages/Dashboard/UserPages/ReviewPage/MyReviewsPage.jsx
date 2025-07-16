import React from "react";
import ReviewCard from "./ReviewCard";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loader from "../../../../components/Loader/Loader";
import { useQuery } from "@tanstack/react-query";
import { FaRegCommentDots } from "react-icons/fa";
import { confirmAlert, errorAlert, successAlert } from "../../../alerts/alerts";

const MyReviewsPage = () => {
  // /user/reviews
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const {
    data: reviews = [],
    refetch,
    isPending,
  } = useQuery({
    queryKey: ["reviews", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/user/reviews?email=${user?.email}`);
      return res.data;
    },
  });
  const handleDelete = async (id) => {
    console.log("Delete review with id:", id);
    const result = await confirmAlert(
      "You won't be able to revert this!",
      "Yes, delete it"
    );

    if (!result.isConfirmed) return; // user canceled
    const res = await axiosSecure.delete(`/reviews/${id}`);
    console.log(res);
    if (res.data.deletedCount) {
      // Optionally show an error alert or toast here
      successAlert("Deleted!", "Review deleted successfully");
      refetch();
    } else {
      errorAlert("Not Found!", "Review not found or already deleted");
    }
  };

  if (isPending) return <Loader />;
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] text-center mb-8">
        My Property Reviews
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
        {reviews.length ? (
          reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <div className="col-span-2  bg-yellow-50 border border-yellow-300 text-yellow-800 px-4 py-16 rounded-lg shadow-sm">
            <p className="text-sm max-w-[500px] mx-auto text-center flex flex-col items-center justify-center">
              <FaRegCommentDots size={32} className="mb-6" />
              You haven’t reviewed any properties yet. Explore properties and
              share your experience by leaving a review!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyReviewsPage;
