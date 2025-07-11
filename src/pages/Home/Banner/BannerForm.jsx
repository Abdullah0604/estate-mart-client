import { FaMapMarkerAlt, FaDollarSign, FaSearch } from "react-icons/fa";

function BannerForm() {
  return (
    <form className="bg-white rounded-xl shadow-lg py-8 px-5 space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4">
      <div className="sm:col-span-2 text-center mb-4 sm:mb-8">
        <h2 className="text-2xl font-semibold text-gray-800">
          Start Your Property Search
        </h2>
        <p className="text-sm text-gray-500">
          Discover thousands of verified properties
        </p>
      </div>

      {/* Location Field */}
      <div>
        <label className="font-semibold text-gray-800 block mb-2">
          Location
        </label>
        <div className="relative">
          <FaMapMarkerAlt className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Enter city or neighborhood"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#077F46]"
          />
        </div>
      </div>

      {/* Budget Field */}
      <div>
        <label className="font-semibold text-gray-800 block mb-2">
          Budget Range
        </label>
        <div className="relative">
          <FaDollarSign className="absolute left-3 top-3 text-gray-400" />
          <input
            type="number"
            placeholder="Any price"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#077F46]"
          />
        </div>
      </div>

      {/* Button Row */}
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full bg-[#077F46] hover:bg-[#066e3e] text-white font-semibold py-2 rounded-lg flex justify-center items-center gap-2"
        >
          <FaSearch size={18} />
          Find Properties
        </button>
      </div>
    </form>
  );
}
export default BannerForm;
