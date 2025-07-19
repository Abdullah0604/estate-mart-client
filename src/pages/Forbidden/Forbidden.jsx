import { Link } from "react-router";
import forbiddenImage from "../../assets/errors/403-forbidden.svg";

const Forbidden = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 px-4 py-10">
      <div className="flex flex-col lg:flex-row items-center gap-10 max-w-6xl mx-auto text-center lg:text-left">
        <img src={forbiddenImage} alt="Forbidden" className="w-72 md:w-96" />
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-red-700 mb-4">
            403 - Forbidden
          </h1>
          <p className="text-gray-700 mb-6 text-base md:text-lg">
            You don’t have permission to access this page. Please contact the
            administrator if you believe this is a mistake.
          </p>
          <Link
            to="/"
            className="inline-block px-5 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition duration-300 text-sm md:text-base"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Forbidden;
