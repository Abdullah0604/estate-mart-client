import React, { useState } from "react";

import { toast } from "react-toastify";
import ReviewCard from "./ReviewCard";

// Dummy reviews (replace with fetched data)
const dummyReviews = [
  {
    id: "rev1",
    reviewerName: "Tania Rahman",
    reviewerEmail: "tania@example.com",
    reviewerImage: "https://i.pravatar.cc/150?img=11",
    reviewText: "The property was exactly as described. Great experience!",
  },
  {
    id: "rev2",
    reviewerName: "Fahim Karim",
    reviewerEmail: "fahim@example.com",
    reviewerImage: "https://i.pravatar.cc/150?img=22",
    reviewText:
      "Loved the agent's responsiveness and the location was perfect.",
  },
  {
    id: "rev3",
    reviewerName: "Anika Jahan",
    reviewerEmail: "anika@example.com",
    reviewerImage: "https://i.pravatar.cc/150?img=33",
    reviewText: "Smooth process and excellent service. Highly recommended!",
  },
];

const ManageReviews = () => {
  const [reviews, setReviews] = useState(dummyReviews);

  const handleDelete = (id) => {
    const updated = reviews.filter((r) => r.id !== id);
    setReviews(updated);
    toast.success("Review deleted successfully");
    // Also call backend to remove review from both admin & user collection
  };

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
