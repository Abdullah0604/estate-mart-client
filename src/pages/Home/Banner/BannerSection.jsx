import { MdOutlineHomeWork } from "react-icons/md";
import bannerImg from "../../../assets/house/property-10.jpg";
import float1 from "../../../assets/house/property-11.jpg";
import float2 from "../../../assets/house/property-12.jpg";
import BannerStats from "./BannerStats";
import { Link } from "react-router";
import { FaSearch } from "react-icons/fa";

const Banner = () => {
  return (
    <section className=" py-12 px-4  pt-36 ">
      <div className="max-w-[1480px] mx-auto flex flex-col-reverse min-[1000px]:flex-row gap-y-24 ">
        {/* Left Side */}
        <div className="flex-1">
          {/* Badge */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#077F46]/10 text-[#077F46] rounded-full w-fit">
              <MdOutlineHomeWork className="text-xl" />
              <span className="text-sm font-medium py-2">
                Find Your Dream Home
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl mt-6 mb-3  md:text-4xl xl:text-5xl font-bold text-gray-800 leading-tight">
              Discover Luxury Properties <br className="hidden md:block" /> with
              Ease
            </h1>

            {/* Description */}
            <p className="text-gray-600 mb-7    max-w-xl">
              EstateMart helps you explore verified real estate listings across
              the country with confidence and convenience.
            </p>
          </div>

          <div className="">
            <Link to="/all-properties">
              <button
                type="submit"
                className="w-full bg-[#077F46] hover:bg-[#066e3e] text-white font-semibold py-2 rounded-lg flex justify-center items-center gap-2"
              >
                <FaSearch size={18} />
                Find Properties
              </button>
            </Link>
          </div>

          {/* Stats */}
          <BannerStats />
        </div>

        {/* Right Side */}
        <div className=" flex-1 relative w-full flex justify-center">
          <div className="relative w-full md:w-[480px] md:h-[480px] lg:w-[420px]  lg:h-[420px] xl:w-[480px] xl:h-[480px] ">
            <img
              src={bannerImg}
              alt="Main"
              className="w-full h-full object-cover rounded-3xl  "
            />

            <img
              src={float1}
              alt="float-1"
              className="hidden min-[900px]:block absolute top-[-20px] left-[-30px] w-24 h-24 object-cover rounded-xl shadow-md border-2 border-white "
            />

            <img
              src={float2}
              alt="float-2"
              className="hidden min-[900px]:block absolute bottom-[-20px] right-[-20px] w-24 h-24 object-cover rounded-xl shadow-md border-2 border-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
