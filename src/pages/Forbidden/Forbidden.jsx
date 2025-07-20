import { Link } from "react-router";
import forbiddenImage from "../../assets/errors/403-forbidden.svg";

const Forbidden = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-gray-700 px-4 pt-24">
      <div className=" max-w-3xl px-2 md:px-8 lg:px-16 rounded-xl py-10  dark:bg-slate-100 text-center">
        <img
          src={forbiddenImage}
          alt="404 Not Found"
          className="max-w-sm mx-auto w-full mb-6 rounded-lg shadow-lg"
        />
        <h1 className="text-4xl font-bold mb-2 "> 403 - Forbidden</h1>
        <p className="mb-6 text-center ">
          You don’t have permission to access this page. Please contact the
          administrator if you believe this is a mistake.
        </p>
        <Link to="/">
          <button className="px-6 py-2 bg-green-700 text-white rounded-md hover:bg-green-800 transition">
            Go to Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Forbidden;
