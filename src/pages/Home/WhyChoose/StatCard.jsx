const StatCard = ({ icon, value, title, description }) => (
  <div className="bg-white rounded-lg shadow-md p-6 py-8 text-center hover:bg-green-100 hover:scale-105 duration-300">
    <span>{icon}</span>
    <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    <p className="font-semibold text-gray-700">{title}</p>
    <p className="text-sm text-gray-400">{description}</p>
  </div>
);

export default StatCard;
