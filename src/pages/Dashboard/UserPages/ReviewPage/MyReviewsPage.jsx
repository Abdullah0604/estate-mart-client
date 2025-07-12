import React from "react";
import ReviewCard from "./ReviewCard";

const MyReviewsPage = () => {
  const reviews = [
    {
      id: "r1",
      propertyTitle: "Modern City Apartment",
      agentName: "Tanjil Hasan",
      reviewTime: "2 days ago",
      description:
        "Great experience! Agent was very professional and helpful throughout the process.",
    },
    {
      id: "r2",
      propertyTitle: "Family House in Uttara",
      agentName: "Faria Sultana",
      reviewTime: "5 days ago",
      description:
        "Property was well-maintained and matched the description perfectly. Highly recommended!",
    },
  ];

  const handleDelete = (id) => {
    console.log("Delete review with id:", id);
    // You’ll implement the deletion logic with backend here
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-[#077F46] text-center mb-8">
        My Property Reviews
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} onDelete={handleDelete} />
        ))}
      </div>
    </section>
  );
};

export default MyReviewsPage;
