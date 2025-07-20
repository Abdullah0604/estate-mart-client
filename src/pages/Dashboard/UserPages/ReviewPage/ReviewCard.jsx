import React from "react";
import { FaTrash, FaUserTie, FaClock } from "react-icons/fa";

const getDayHourAgo = (dateString) => {
  const reviewedTime = new Date(dateString);
  const now = new Date();
  const diffMs = now - reviewedTime;

  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays >= 1) {
    return diffDays === 1
      ? "Reviewed 1 day ago"
      : `Reviewed ${diffDays} days ago`;
  }

  if (diffHours >= 1) {
    return diffHours === 1
      ? "Reviewed 1 hour ago"
      : `Reviewed ${diffHours} hours ago`;
  }

  if (diffMinutes >= 1) {
    return diffMinutes === 1
      ? "Reviewed 1 minute ago"
      : `Reviewed ${diffMinutes} minutes ago`;
  }

  return "Reviewed just now";
};

const ReviewCard = ({ review, onDelete }) => {
  const { _id, propertyTitle, agentName, reviewTime, description } = review;

  return (
    <div className="bg-white p-5 rounded-lg shadow-md space-y-2 flex flex-col justify-between">
      <h3 className="text-xl font-semibold text-[#077F46]">{propertyTitle}</h3>
      <p className="flex items-center gap-2 text-sm text-gray-600">
        <FaUserTie /> Agent: {agentName}
      </p>
      <p className="flex items-center gap-2 text-sm text-gray-500">
        <FaClock /> {getDayHourAgo(reviewTime)}
      </p>
      <p className="text-gray-700 text-sm">{description}</p>

      <button
        onClick={() => onDelete(_id)}
        className="mt-2 inline-flex items-center gap-2 bg-red-100 text-red-600 text-sm font-medium px-4 py-2 rounded hover:bg-red-200 transition"
      >
        <FaTrash /> Delete Review
      </button>
    </div>
  );
};

export default ReviewCard;
