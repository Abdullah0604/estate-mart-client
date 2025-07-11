function BannerStats() {
  const stats = [
    { title: "120+", desc: "Properties Sold Daily" },
    { title: "50+", desc: "Professional Agents" },
    { title: "98%", desc: "Success Rate" },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-7">
      {stats.map((stat) => (
        <div
          key={stat.desc}
          className="text-center sm:text-left shadow-md bg-white py-4 px-6 rounded-lg"
        >
          <h3 className="text-3xl font-bold text-[#077F46]">{stat.title}</h3>
          <p className="text-gray-600 text-sm">{stat.desc}</p>
        </div>
      ))}
    </div>
  );
}
export default BannerStats;
