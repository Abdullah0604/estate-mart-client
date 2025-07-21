import { Link } from "react-router";
import errorImage from "../../assets/errors/404-error.svg";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-gray-700 px-4 pt-24">
      <div className="px-2 md:px-8 lg:px-16 rounded-xl py-10  dark:bg-slate-100 text-center">
        <img
          src={errorImage}
          alt="404 Not Found"
          className="max-w-sm w-full mb-6 rounded-lg shadow-lg"
        />
        <h1 className="text-4xl font-bold mb-2 ">404 - Page Not Found</h1>
        <p className="mb-6 text-center ">
          Sorry, the page you are looking for does not exist.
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

export default NotFound;
