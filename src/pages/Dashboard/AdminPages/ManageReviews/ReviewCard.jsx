import { FaTrashAlt } from "react-icons/fa";

const ReviewCard = ({ review, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 relative">
      <div className="flex items-center gap-4 mb-4">
        <img
          src={review.reviewerImage}
          alt={review.reviewerName}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="text-lg font-semibold text-[#077F46]">
            {review.reviewerName}
          </h3>
          <p className="text-sm text-gray-500">{review.reviewerEmail}</p>
        </div>
      </div>
      <p className="text-gray-700 mb-4 text-sm">{review.reviewText}</p>
      <button
        onClick={() => onDelete(review.id)}
        className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition"
        title="Delete Review"
      >
        <FaTrashAlt size={16} />
      </button>
    </div>
  );
};

export default ReviewCard;
