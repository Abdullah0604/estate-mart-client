const ReviewCard = ({ userName, userImage, reviewText, propertyTitle }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-center gap-4 mb-4">
      <img
        src={userImage}
        alt={userName}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <p className="text-sm font-semibold text-gray-800">{userName}</p>
        <p className="text-xs text-gray-500">Property: {propertyTitle}</p>
      </div>
    </div>
    <p className="text-sm text-gray-700">"{reviewText}"</p>
  </div>
);

export default ReviewCard;
