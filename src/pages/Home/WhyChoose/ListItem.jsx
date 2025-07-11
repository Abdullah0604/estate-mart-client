const ListItem = ({ icon, title, description }) => (
  <li className="flex items-start gap-4 shadow-md py-3 px-2 rounded-lg">
    <span className="p-2 px-2.5 bg-primaryColor rounded-full">{icon}</span>
    <div>
      <h4 className="font-semibold text-gray-800 text-lg">{title}</h4>
      <p className="text-gray-500 text-xs md:text-sm">{description}</p>
    </div>
  </li>
);

export default ListItem;
