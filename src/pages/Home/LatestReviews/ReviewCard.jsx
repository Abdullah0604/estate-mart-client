const ReviewCard = ({ name, image, review, property }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-center gap-4 mb-4">
      <img
        src={image}
        alt={name}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <p className="text-sm font-semibold text-gray-800">{name}</p>
        <p className="text-xs text-gray-500">Property: {property}</p>
      </div>
    </div>
    <p className="text-sm text-gray-700">"{review}"</p>
  </div>
);

export default ReviewCard;
