import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import ReviewCard from "./ReviewCard";
import { confirmAlert, errorAlert, successAlert } from "../../../alerts/alerts";
import Loader from "../../../../components/Loader/Loader";

// "/all/reviews"
const ManageReviews = () => {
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
      const res = await axiosSecure.get("/all/reviews");
      return res.data;
    },
  });
  const handleDelete = async (id) => {
    // console.log("Delete review with id:", id);
    const result = await confirmAlert(
      "You won't be able to revert this!",
      "Yes, delete it"
    );

    if (!result.isConfirmed) return; // user canceled
    const res = await axiosSecure.delete(`/reviews/${id}`);
    // console.log(res);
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
    <section className="px-4 md:px-8 lg:px-12 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] mb-8 text-center">
        Manage User Reviews
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} onDelete={handleDelete} />
        ))}
        {reviews.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            No reviews available.
          </p>
        )}
      </div>
    </section>
  );
};

export default ManageReviews;
