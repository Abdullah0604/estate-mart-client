import { Link } from "react-router";

function Logo() {
  return (
    <div className="inline-block ">
      <Link to="/">
        <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-emerald-700 via-emerald-500 to-emerald-400 bg-clip-text text-transparent tracking-wide">
          EstateMart
        </h2>
        <span className="block text-[10px]  font-medium text-gray-500 uppercase  tracking-[2.3px] -mt-1">
          Where Dreams Meet Realty
        </span>
      </Link>
    </div>
  );
}
export default Logo;
